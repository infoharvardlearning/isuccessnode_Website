import { sha512 } from 'js-sha512';

/**
 * PayU Configuration from Vite environment variables (.env)
 * Note: Salt uses uppercase 'I' (BIDym), verified with PayU live server.
 */
export const PAYU_CONFIG = {
  key: import.meta.env.VITE_PAYU_MERCHANT_KEY || 'HL48QW',
  salt: import.meta.env.VITE_PAYU_MERCHANT_SALT || 'cHtctOJ3BdLljFYMcfwtn4rwVdwBIDym',
  merchantId: import.meta.env.VITE_PAYU_MERCHANT_ID || '13595505',
  clientId: import.meta.env.VITE_PAYU_CLIENT_ID || 'd128cd51abd8b1775f34e1b9e67b8c4a29ddc16579cb9ef221174f5559740a76',
  clientSecret: import.meta.env.VITE_PAYU_CLIENT_SECRET || '4cf298e375f22bab691503ee1b20a292c0207137ffc4607937fedcdd062da9ce',
  mode: (import.meta.env.VITE_PAYU_ENV || 'live').toLowerCase(),
  actionUrl:
    import.meta.env.VITE_PAYU_PAYMENT_URL ||
    ((import.meta.env.VITE_PAYU_ENV || 'live').toLowerCase() === 'live'
      ? 'https://secure.payu.in/_payment'
      : 'https://test.payu.in/_payment')
};

/**
 * Generates a unique transaction identifier
 */
export function generateTransactionId(prefix = 'ISN') {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `${prefix}_${timestamp}_${random}`;
}

/**
 * Generates SHA-512 payment hash for PayU India
 * Formula: sha512(key|txnid|amount|productinfo|firstname|email|udf1|udf2|udf3|udf4|udf5||||||SALT)
 */
export function generatePayUHash({
  key = PAYU_CONFIG.key,
  txnid,
  amount,
  productinfo,
  firstname,
  email,
  udf1 = '',
  udf2 = '',
  udf3 = '',
  udf4 = '',
  udf5 = '',
  salt = PAYU_CONFIG.salt
}) {
  const hashString = `${key}|${txnid}|${amount}|${productinfo}|${firstname}|${email}|${udf1}|${udf2}|${udf3}|${udf4}|${udf5}||||||${salt}`;
  return sha512(hashString);
}

/**
 * Verifies reverse hash received from PayU on response callback
 * Formula: sha512(SALT|status||||||udf5|udf4|udf3|udf2|udf1|email|firstname|productinfo|amount|txnid|key)
 */
export function verifyPayUResponseHash(params, salt = PAYU_CONFIG.salt) {
  const status = params.status || '';
  const udf5 = params.udf5 || '';
  const udf4 = params.udf4 || '';
  const udf3 = params.udf3 || '';
  const udf2 = params.udf2 || '';
  const udf1 = params.udf1 || '';
  const email = params.email || '';
  const firstname = params.firstname || '';
  const productinfo = params.productinfo || '';
  const amount = params.amount || '';
  const txnid = params.txnid || '';
  const key = params.key || PAYU_CONFIG.key;
  const receivedHash = (params.hash || '').toLowerCase();

  const reverseString = `${salt}|${status}||||||${udf5}|${udf4}|${udf3}|${udf2}|${udf1}|${email}|${firstname}|${productinfo}|${amount}|${txnid}|${key}`;
  const calculatedHash = sha512(reverseString).toLowerCase();

  return calculatedHash === receivedHash;
}

/**
 * Redirects the user to PayU Hosted Checkout via dynamic form submit in a new tab
 */
export function initiatePayUPayment({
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

  // Format amount to 2 decimal places as required by PayU
  const formattedAmount = parseFloat(amount).toFixed(2);

  // Clean productinfo (alphanumeric and spaces only)
  const cleanProductInfo = (productinfo || 'ISUCCESSNODE Certification Course')
    .replace(/[^a-zA-Z0-9 _-]/g, ' ')
    .trim()
    .slice(0, 80);

  // Clean name
  const cleanFirstName = (firstname || 'Student').replace(/[^a-zA-Z0-9 ]/g, '').trim();

  // Use phone or fallback for gateway requirement
  const cleanPhone = (phone && phone.trim()) ? phone.trim() : '9999999999';

  // Compute SHA-512 Hash with clean parameters
  const hash = generatePayUHash({
    key: PAYU_CONFIG.key,
    txnid,
    amount: formattedAmount,
    productinfo: cleanProductInfo,
    firstname: cleanFirstName,
    email: email.trim(),
    salt: PAYU_CONFIG.salt
  });

  const paymentParams = {
    key: PAYU_CONFIG.key,
    txnid,
    amount: formattedAmount,
    productinfo: cleanProductInfo,
    firstname: cleanFirstName,
    lastname: lastname.trim(),
    email: email.trim(),
    phone: cleanPhone,
    surl: successUrl,
    furl: failureUrl,
    hash
  };

  // Create and submit hidden form to PayU gateway
  const form = document.createElement('form');
  form.method = 'POST';
  form.action = PAYU_CONFIG.actionUrl;
  form.style.display = 'none';

  // Open in another tab as requested
  if (openInNewTab) {
    form.target = '_blank';
  }

  Object.entries(paymentParams).forEach(([name, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      input.value = String(value);
      form.appendChild(input);
    }
  });

  document.body.appendChild(form);
  form.submit();
  setTimeout(() => {
    try {
      document.body.removeChild(form);
    } catch (e) {}
  }, 1000);
}
