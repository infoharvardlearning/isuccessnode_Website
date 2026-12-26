import { sha512 } from 'js-sha512';

/**
 * Easebuzz Configuration from Vite environment variables (.env)
 */
export const EASEBUZZ_CONFIG = {
  key: import.meta.env.VITE_EASEBUZZ_KEY || 'R4VX6O4VBZ',
  salt: import.meta.env.VITE_EASEBUZZ_SALT || 'XLFKJ9NYC8',
  initiateUrl: import.meta.env.VITE_EASEBUZZ_INITIATE_URL || 'https://pay.easebuzz.in/payment/initiateLink',
  payBaseUrl: import.meta.env.VITE_EASEBUZZ_PAY_URL || 'https://pay.easebuzz.in/pay/'
};

/**
 * Generates unique transaction ID for Easebuzz
 */
export function generateEasebuzzTxnId(prefix = 'EB') {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `${prefix}_${timestamp}_${random}`;
}

/**
 * Generates SHA-512 payment hash for Easebuzz
 * Formula: sha512(key|txnid|amount|productinfo|firstname|email|udf1|udf2|udf3|udf4|udf5|udf6|udf7|udf8|udf9|udf10|salt)
 */
export function generateEasebuzzHash({
  key = EASEBUZZ_CONFIG.key,
  txnid,
  amount,
  productinfo,
  firstname,
  email,
  salt = EASEBUZZ_CONFIG.salt
}) {
  const hashString = `${key}|${txnid}|${amount}|${productinfo}|${firstname}|${email}|||||||||||${salt}`;
  return sha512(hashString);
}

/**
 * Initiates an Easebuzz payment and opens the checkout page in a new tab
 */
export async function initiateEasebuzzPayment({
  txnid,
  amount,
  productinfo,
  firstname,
  lastname = '',
  email,
  phone = '9999999999',
  surl,
  furl,
  openInNewTab = true
}) {
  const origin = window.location.origin;
  const successUrl = surl || `${origin}/payment-success`;
  const failureUrl = furl || `${origin}/payment-failure`;

  const formattedAmount = parseFloat(amount).toFixed(2);
  const cleanProductInfo = (productinfo || 'ISUCCESSNODE Certification Course')
    .replace(/[^a-zA-Z0-9 _-]/g, ' ')
    .trim()
    .slice(0, 80);

  const cleanFirstName = (firstname || 'Student').replace(/[^a-zA-Z0-9 ]/g, '').trim();
  const cleanPhone = (phone && phone.trim()) ? phone.trim() : '9999999999';

  // Pre-open new tab synchronously within user click event to prevent popup blocker
  let newTab = null;
  if (openInNewTab) {
    try {
      newTab = window.open('', '_blank');
      if (newTab) {
        newTab.document.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>Redirecting to Easebuzz Secure Checkout...</title>
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; background: #f8fafc; color: #1e293b; }
              .box { text-align: center; padding: 2.5rem 2rem; background: white; border-radius: 14px; box-shadow: 0 10px 30px rgba(0,0,0,0.08); max-width: 420px; border: 1px solid #e2e8f0; }
              .spinner { width: 40px; height: 40px; border: 3px solid #e2e8f0; border-top-color: #1a1aff; border-radius: 50%; animation: spin 0.8s linear infinite; margin: 0 auto 1.25rem; }
              @keyframes spin { to { transform: rotate(360deg); } }
            </style>
          </head>
          <body>
            <div class="box">
              <div class="spinner"></div>
              <h3 style="margin: 0 0 0.5rem; font-size: 1.15rem; font-weight: 700;">Connecting to Easebuzz Gateway</h3>
              <p style="margin: 0; color: #64748b; font-size: 0.9rem; line-height: 1.5;">Preparing your secure payment session. You will be redirected momentarily...</p>
            </div>
          </body>
          </html>
        `);
      }
    } catch (e) {
      console.warn('Could not pre-open tab', e);
    }
  }

  try {
    const payload = {
      txnid,
      amount: formattedAmount,
      productinfo: cleanProductInfo,
      firstname: cleanFirstName,
      lastname: lastname.trim(),
      email: email.trim(),
      phone: cleanPhone,
      surl: successUrl,
      furl: failureUrl
    };

    // Request the access key from backend proxy endpoint with .php fallback for cPanel
    let response;
    try {
      response = await fetch('/api/easebuzz-initiate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (response.status === 404) {
        response = await fetch('/api/easebuzz-initiate.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });
      }
    } catch (fetchErr) {
      response = await fetch('/api/easebuzz-initiate.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });
    }

    const data = await response.json();

    if (data && data.status === 1 && data.paymentUrl) {
      if (newTab && !newTab.closed) {
        newTab.location.href = data.paymentUrl;
      } else if (openInNewTab) {
        window.open(data.paymentUrl, '_blank');
      } else {
        window.location.href = data.paymentUrl;
      }
      return {
        success: true,
        paymentUrl: data.paymentUrl,
        access_key: data.access_key,
        txnid
      };
    } else {
      if (newTab && !newTab.closed) {
        newTab.close();
      }
      throw new Error(data?.error || 'Failed to initialize Easebuzz payment gateway.');
    }
  } catch (err) {
    if (newTab && !newTab.closed) {
      newTab.close();
    }
    throw err;
  }
}
