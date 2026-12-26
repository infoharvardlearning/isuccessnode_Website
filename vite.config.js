import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import crypto from 'crypto';

function splitIpCandidates(raw) {
  if (!raw || typeof raw !== 'string') return [];
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((ip) => (ip.toLowerCase().startsWith('::ffff:') ? ip.slice(7) : ip));
}

function extractPublicIpv4(raw) {
  for (const ip of splitIpCandidates(raw)) {
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)) {
      const octets = ip.split('.').map(Number);
      if (octets.some((n) => n < 0 || n > 255)) continue;
      const [a, b] = octets;
      if (
        a === 0 ||
        a === 10 ||
        a === 127 ||
        (a === 169 && b === 254) ||
        (a === 172 && b >= 16 && b <= 31) ||
        (a === 192 && b === 168)
      ) {
        continue;
      }
      return ip;
    }
  }
  return '';
}

function extractPublicIp(raw) {
  const ipv4 = extractPublicIpv4(raw);
  if (ipv4) return ipv4;

  for (const ip of splitIpCandidates(raw)) {
    if (ip.includes(':')) {
      const lower = ip.toLowerCase();
      if (
        lower === '::1' ||
        lower === '::' ||
        lower.startsWith('fe80:') ||
        lower.startsWith('fc') ||
        lower.startsWith('fd')
      ) {
        continue;
      }
      return ip;
    }
  }
  return '';
}

async function raceNodeIpProviders(providers, validator, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await Promise.any(
      providers.map(async (provider) => {
        const res = await fetch(provider.url, {
          headers: { Accept: 'application/json' },
          signal: controller.signal
        });
        if (!res.ok) throw new Error('Lookup failed');
        const data = await res.json();
        const valid = validator(provider.parse(data));
        if (!valid) throw new Error('Invalid IP');
        return valid;
      })
    );
  } catch {
    return '';
  } finally {
    clearTimeout(timer);
    controller.abort();
  }
}

async function resolvePublicIpServerSide(timeoutMs = 4500) {
  const ipv4Providers = [
    { url: 'https://api.ipify.org?format=json', parse: (d) => d?.ip },
    { url: 'https://api-ipv4.ip.sb/jsonip', parse: (d) => d?.ip },
    { url: 'https://ipv4.seeip.org/jsonip', parse: (d) => d?.ip },
    { url: 'https://api4.my-ip.io/v2/ip.json', parse: (d) => d?.ip }
  ];

  const ipv4 = await raceNodeIpProviders(ipv4Providers, extractPublicIpv4, Math.min(timeoutMs, 3000));
  if (ipv4) return ipv4;

  const fallbackProviders = [
    { url: 'https://api.bigdatacloud.net/data/client-info', parse: (d) => d?.ipString },
    { url: 'https://get.geojs.io/v1/ip.json', parse: (d) => d?.ip },
    { url: 'https://ipwho.is/', parse: (d) => d?.ip }
  ];
  return raceNodeIpProviders(fallbackProviders, extractPublicIp, 2000);
}

function registerClientIpMiddleware(server) {
  server.middlewares.use(async (req, res, next) => {
    const url = req.url || '';
    if (req.method === 'GET' && url.startsWith('/api/client-ip')) {
      const headerCandidates = [
        req.headers['cf-connecting-ip'],
        req.headers['true-client-ip'],
        req.headers['x-real-ip'],
        req.headers['x-forwarded-for'],
        req.socket?.remoteAddress
      ];

      let ip = '';
      for (const candidate of headerCandidates) {
        ip = extractPublicIpv4(Array.isArray(candidate) ? candidate.join(',') : candidate);
        if (ip) break;
      }

      if (!ip) {
        ip = await resolvePublicIpServerSide();
      }

      if (!ip) {
        for (const candidate of headerCandidates) {
          ip = extractPublicIp(Array.isArray(candidate) ? candidate.join(',') : candidate);
          if (ip) break;
        }
      }

      res.writeHead(200, {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-store'
      });
      res.end(JSON.stringify({ ip }));
      return;
    }
    next();
  });
}

function paymentGatewayPlugin() {
  return {
    name: 'payment-gateway-plugin',
    configurePreviewServer(server) {
      registerClientIpMiddleware(server);
    },
    configureServer(server) {
      registerClientIpMiddleware(server);
      server.middlewares.use(async (req, res, next) => {
        const url = req.url || '';

        // 1. Easebuzz Server-to-Server Initiate API Endpoint
        if (req.method === 'POST' && url.startsWith('/api/easebuzz-initiate')) {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
          });
          req.on('end', async () => {
            try {
              const data = JSON.parse(body || '{}');
              const env = loadEnv('development', process.cwd(), '');
              const key = env.VITE_EASEBUZZ_KEY || 'R4VX6O4VBZ';
              const salt = env.VITE_EASEBUZZ_SALT || 'XLFKJ9NYC8';
              const initiateUrl = env.VITE_EASEBUZZ_INITIATE_URL || 'https://pay.easebuzz.in/payment/initiateLink';
              const payBaseUrl = env.VITE_EASEBUZZ_PAY_URL || 'https://pay.easebuzz.in/pay/';

              const txnid = data.txnid || ('EB_' + Date.now());
              const amount = parseFloat(data.amount).toFixed(2);
              const productinfo = (data.productinfo || 'ISUCCESSNODE Certification Course').slice(0, 80);
              const firstname = (data.firstname || 'Student').trim();
              const email = (data.email || 'student@example.com').trim();
              const phone = (data.phone || '9999999999').trim();
              const surl = data.surl || 'http://localhost:3001/payment-success';
              const furl = data.furl || 'http://localhost:3001/payment-failure';

              // Easebuzz SHA-512 Hash
              const hashStr = `${key}|${txnid}|${amount}|${productinfo}|${firstname}|${email}|||||||||||${salt}`;
              const hash = crypto.createHash('sha512').update(hashStr).digest('hex');

              const formBody = new URLSearchParams({
                key,
                txnid,
                amount,
                productinfo,
                firstname,
                email,
                phone,
                surl,
                furl,
                hash
              });

              const response = await fetch(initiateUrl, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/x-www-form-urlencoded',
                  'Accept': 'application/json'
                },
                body: formBody.toString()
              });

              const result = await response.json();
              if (result && result.status === 1 && result.data) {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(
                  JSON.stringify({
                    status: 1,
                    access_key: result.data,
                    paymentUrl: `${payBaseUrl}${result.data}`,
                    txnid
                  })
                );
              } else {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(
                  JSON.stringify({
                    status: 0,
                    error: result?.data || 'Failed to initiate Easebuzz payment',
                    raw: result
                  })
                );
              }
            } catch (err) {
              res.writeHead(500, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ status: 0, error: err.message }));
            }
          });
          return;
        }

        // 2. Gateway Post Callback Handler (PayU & Easebuzz)
        if (req.method === 'POST') {
          if (url.startsWith('/api/client-log')) {
            let body = '';
            req.on('data', (chunk) => {
              body += chunk;
            });
            req.on('end', () => {
              try {
                const log = JSON.parse(body || '{}');
                console.warn('\n⚠️ [BROWSER CLIENT REPORT]:', log);
              } catch {
                console.warn('\n⚠️ [BROWSER CLIENT REPORT]:', body);
              }
              res.writeHead(200, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ ok: true }));
            });
            return;
          }

          if (url.startsWith('/payment-success') || url.startsWith('/payment-failure') || url.startsWith('/checkout')) {
            let body = '';
            req.on('data', (chunk) => {
              body += chunk;
            });
            req.on('end', () => {
              const params = new URLSearchParams(body);
              const status = (params.get('status') || '').toLowerCase();
              let targetPath = '/payment-success';
              if (
                url.startsWith('/payment-failure') ||
                status === 'failure' ||
                status === 'cancel' ||
                status === 'usercancelled'
              ) {
                targetPath = '/payment-failure';
              }
              const queryString = params.toString();
              const redirectUrl = queryString ? `${targetPath}?${queryString}` : targetPath;
              res.writeHead(303, { Location: redirectUrl });
              res.end();
            });
            return;
          }
        }

        next();
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), paymentGatewayPlugin()],
  publicDir: 'public',
  server: {
    host: '0.0.0.0',
    port: 3000,
    open: false,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Content-Security-Policy': "default-src * 'unsafe-inline' 'unsafe-eval' data: blob:; script-src * 'unsafe-inline' 'unsafe-eval' blob:; style-src * 'unsafe-inline'; img-src * data: blob:;"
    }
  },
  preview: {
    host: '0.0.0.0',
    port: 3000
  }
});
