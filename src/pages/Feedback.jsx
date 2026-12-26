import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Feedback.css';

const ACKNOWLEDGEMENT_TEXT =
  'I confirm that the information provided above is accurate to the best of my knowledge. My responses regarding the receipt of the GST Invoice, Study Materials, and Video Lectures reflect my actual delivery and access status.';

const DELIVERY_QUESTIONS = [
  {
    id: 'q4',
    number: '4.',
    fieldKey: 'q4_gst_invoice_received',
    label: 'Have you received your GST Invoice?',
    shortLabel: 'GST Invoice Receipt',
    options: ['Yes, received successfully.', 'Received, but require clarification/correction.']
  },
  {
    id: 'q5',
    number: '5.',
    fieldKey: 'q5_pdf_study_materials_received',
    label: 'Have you received your PDF Study Materials?',
    shortLabel: 'PDF Study Materials',
    options: ['Yes, received and downloaded successfully.', 'Received, but require clarification']
  },
  {
    id: 'q6',
    number: '6.',
    fieldKey: 'q6_video_lecture_access_received',
    label: 'Have you received your Video Lecture Access / Video Lecture Links?',
    shortLabel: 'Video Lecture Access',
    options: ['Yes, received and accessed successfully.', 'Received, but require clarification']
  },
  {
    id: 'q7',
    number: '7.',
    fieldKey: 'q7_all_services_accessed',
    label:
      'Have you successfully accessed all the services and learning resources promised as part of your purchase?',
    shortLabel: 'All Promised Services',
    options: ['Yes, received successfully.', 'Yes, but need some assistance.']
  },
  {
    id: 'q8',
    number: '8.',
    fieldKey: 'q8_require_extra_help_guidance',
    label: 'Do you require extra help or guidance?',
    shortLabel: 'Extra Help / Guidance',
    options: ['Yes', 'No']
  }
];

const SATISFACTION_QUESTIONS = [
  {
    id: 'q9',
    number: '9.',
    fieldKey: 'q9_overall_experience',
    label: 'How would you rate your overall experience?',
    shortLabel: 'Overall Experience',
    options: ['Excellent', 'Very Good', 'Good', 'Average', 'Needs Improvement']
  },
  {
    id: 'q10',
    number: '10.',
    fieldKey: 'q10_speed_and_efficiency',
    label: 'How satisfied are you with the speed and efficiency of our service delivery?',
    shortLabel: 'Delivery Speed & Efficiency',
    options: ['Very Satisfied', 'Satisfied', 'Neutral']
  },
  {
    id: 'q11',
    number: '11.',
    fieldKey: 'q11_communication_and_support',
    label: 'How satisfied are you with the communication and support provided by our team?',
    shortLabel: 'Communication & Support',
    options: ['Very Satisfied', 'Satisfied', 'Neutral']
  }
];

const IPV4_PROVIDERS = [
  { url: '/api/client-ip', parse: (d) => d?.ip },
  { url: 'https://api.ipify.org?format=json', parse: (d) => d?.ip },
  { url: 'https://api-ipv4.ip.sb/jsonip', parse: (d) => d?.ip },
  { url: 'https://ipv4.seeip.org/jsonip', parse: (d) => d?.ip },
  { url: 'https://api4.my-ip.io/v2/ip.json', parse: (d) => d?.ip }
];

const FALLBACK_IP_PROVIDERS = [
  { url: '/api/client-ip', parse: (d) => d?.ip },
  { url: 'https://api.bigdatacloud.net/data/client-info', parse: (d) => d?.ipString },
  { url: 'https://get.geojs.io/v1/ip.json', parse: (d) => d?.ip },
  { url: 'https://ipwho.is/', parse: (d) => d?.ip },
  { url: 'https://api64.ipify.org?format=json', parse: (d) => d?.ip }
];

function extractValidPublicIpv4(raw) {
  if (!raw || typeof raw !== 'string') return '';
  let ip = raw.trim();
  if (ip.toLowerCase().startsWith('::ffff:')) {
    ip = ip.slice(7);
  }
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)) {
    const octets = ip.split('.').map(Number);
    if (octets.some((n) => n < 0 || n > 255)) return '';
    const [a, b] = octets;
    if (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    ) {
      return '';
    }
    return ip;
  }
  return '';
}

function extractValidPublicIp(raw) {
  const ipv4 = extractValidPublicIpv4(raw);
  if (ipv4) return ipv4;

  if (!raw || typeof raw !== 'string') return '';
  const ip = raw.trim();
  if (ip.includes(':') && /^[0-9a-fA-F:]+$/.test(ip)) {
    const lower = ip.toLowerCase();
    if (
      lower === '::1' ||
      lower === '::' ||
      lower.startsWith('fe80:') ||
      lower.startsWith('fc') ||
      lower.startsWith('fd')
    ) {
      return '';
    }
    return ip;
  }
  return '';
}

function raceIpProviders(providers, validator, { timeoutMs, externalSignal }) {
  if (externalSignal?.aborted) return Promise.resolve('');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    externalSignal.addEventListener('abort', onExternalAbort, { once: true });
  }

  return new Promise((resolve) => {
    let settled = false;
    let remaining = providers.length;

    const finish = (ip) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (externalSignal) {
        externalSignal.removeEventListener('abort', onExternalAbort);
      }
      controller.abort();
      resolve(ip);
    };

    providers.forEach((provider) => {
      fetch(provider.url, { signal: controller.signal })
        .then(async (res) => {
          if (!res.ok) return '';
          const contentType = res.headers.get('content-type') || '';
          if (contentType.includes('text/html')) return '';
          const data = await res.json();
          return validator(provider.parse(data));
        })
        .then((ip) => {
          if (ip) {
            finish(ip);
          } else {
            remaining -= 1;
            if (remaining === 0) finish('');
          }
        })
        .catch(() => {
          remaining -= 1;
          if (remaining === 0) finish('');
        });
    });
  });
}

async function fetchPublicClientIp({ timeoutMs = 5500, externalSignal } = {}) {
  const ipv4Budget = Math.min(timeoutMs, 3500);
  const ipv4 = await raceIpProviders(IPV4_PROVIDERS, extractValidPublicIpv4, {
    timeoutMs: ipv4Budget,
    externalSignal
  });
  if (ipv4 || externalSignal?.aborted) return ipv4;

  return raceIpProviders(FALLBACK_IP_PROVIDERS, extractValidPublicIp, {
    timeoutMs: Math.max(timeoutMs - ipv4Budget, 2000),
    externalSignal
  });
}

async function geocodePincodeLocation(pin, city, state, externalSignal) {
  const formatCoords = (latVal, lonVal) => {
    const latNum = Number(latVal);
    const lonNum = Number(lonVal);
    if (!Number.isFinite(latNum) || !Number.isFinite(lonNum)) return '';
    return `${latNum.toFixed(6)}, ${lonNum.toFixed(6)}`;
  };

  // 1. Nominatim structured postalcode query
  if (pin) {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=jsonv2&postalcode=${encodeURIComponent(
          pin
        )}&countrycodes=in&limit=1`,
        { signal: externalSignal }
      );
      if (res.ok) {
        const data = await res.json();
        const match = Array.isArray(data) ? data[0] : null;
        const coords = match ? formatCoords(match.lat, match.lon) : '';
        if (coords) return coords;
      }
    } catch (err) {
      if (err?.name === 'AbortError') return '';
    }
  }

  // 2. Nominatim city + state fallback for rural/newly added pincodes
  const placeQuery = [city, state, 'India'].filter(Boolean).join(', ');
  if (placeQuery && placeQuery !== 'India') {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
          placeQuery
        )}&countrycodes=in&limit=1`,
        { signal: externalSignal }
      );
      if (res.ok) {
        const data = await res.json();
        const match = Array.isArray(data) ? data[0] : null;
        const coords = match ? formatCoords(match.lat, match.lon) : '';
        if (coords) return coords;
      }
    } catch (err) {
      if (err?.name === 'AbortError') return '';
    }
  }

  // 3. Open-Meteo Geocoding fallback
  if (city) {
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          city
        )}&count=5&language=en&format=json`,
        { signal: externalSignal }
      );
      if (res.ok) {
        const data = await res.json();
        const results = Array.isArray(data?.results) ? data.results : [];
        const indianResults = results.filter((r) => r.country_code === 'IN');
        const stateLower = (state || '').toLowerCase();
        const exactStateMatch = indianResults.find(
          (r) => stateLower && (r.admin1 || '').toLowerCase() === stateLower
        );
        const match = exactStateMatch || indianResults[0];
        const coords = match ? formatCoords(match.latitude, match.longitude) : '';
        if (coords) return coords;
      }
    } catch (err) {
      if (err?.name === 'AbortError') return '';
    }
  }

  return '';
}

const INITIAL_FORM_STATE = {
  fullName: '',
  registeredEmail: '',
  pincode: '',
  state: '',
  cityOrVillage: '',
  geoLocation: '',
  q4: '',
  q5: '',
  q6: '',
  q7: '',
  q8: '',
  q9: '',
  q10: '',
  q11: '',
  q12: '',
  acknowledged: false
};

function RadioPillQuestion({ question, value, onChange, error }) {
  const groupId = `${question.id}-group`;
  const errorId = `${question.id}-error`;

  return (
    <fieldset
      id={groupId}
      className={`fb-question-fieldset ${error ? 'has-error' : ''}`}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? errorId : undefined}
    >
      <legend className="fb-question-legend">
        <span className="fb-q-num">{question.number}</span>
        <span>
          {question.label}
          <span className="fb-required" aria-hidden="true">
            *
          </span>
        </span>
      </legend>

      <div className="fb-pills-group" role="radiogroup" aria-label={question.label}>
        {question.options.map((option) => {
          const isSelected = value === option;
          return (
            <label
              key={option}
              className={`fb-pill-label ${isSelected ? 'is-selected' : ''}`}
            >
              <input
                type="radio"
                className="fb-pill-input"
                name={question.id}
                value={option}
                checked={isSelected}
                onChange={() => onChange(question.id, option)}
              />
              <span className="fb-pill-indicator" aria-hidden="true">
                {isSelected && (
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2.5 6.2L5 8.7L9.5 3.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
              <span>{option}</span>
            </label>
          );
        })}
      </div>

      {error && (
        <p id={errorId} className="fb-field-error" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}

export default function Feedback() {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [errorList, setErrorList] = useState([]);
  const [pincodeStatus, setPincodeStatus] = useState({ state: 'idle', message: '' });
  const [gpsStatus, setGpsStatus] = useState({ state: 'idle', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedReceipt, setSubmittedReceipt] = useState(null);

  const clientIpRef = useRef('');
  const geoSourceRef = useRef('');
  const pincodeAbortRef = useRef(null);
  const errorSummaryRef = useRef(null);
  const topContainerRef = useRef(null);

  useEffect(() => {
    document.title = 'Customer Service Delivery & Feedback | ISUCCESSNODE';

    // Silently capture client IP (IPv4 preferred) in the background without displaying it on screen
    let isMounted = true;
    const mountController = new AbortController();

    const captureIpSilently = async () => {
      if (extractValidPublicIpv4(clientIpRef.current)) return;
      const ip = await fetchPublicClientIp({
        timeoutMs: 6000,
        externalSignal: mountController.signal
      });
      if (isMounted && ip) {
        clientIpRef.current = ip;
      }
    };

    captureIpSilently();
    window.addEventListener('online', captureIpSilently);

    return () => {
      isMounted = false;
      mountController.abort();
      window.removeEventListener('online', captureIpSilently);
      if (pincodeAbortRef.current) {
        pincodeAbortRef.current.abort();
      }
    };
  }, []);

  const clearFieldError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const lookupPincode = async (
    pin,
    { preserveExistingOnFail = false, resolveGeoFromPincode = false } = {}
  ) => {
    if (pincodeAbortRef.current) {
      pincodeAbortRef.current.abort();
    }
    const controller = new AbortController();
    pincodeAbortRef.current = controller;

    setPincodeStatus({ state: 'loading', message: 'Verifying pincode with India Post...' });

    let resolvedState = '';
    let resolvedCity = '';

    try {
      const response = await fetch(`https://api.postalpincode.in/pincode/${pin}`, {
        signal: controller.signal
      });
      if (!response.ok) {
        throw new Error('Pincode service unavailable');
      }
      const data = await response.json();
      const result = Array.isArray(data) ? data[0] : null;

      if (result && result.Status === 'Success' && Array.isArray(result.PostOffice) && result.PostOffice.length > 0) {
        const po = result.PostOffice[0];
        resolvedState = po.State || '';
        resolvedCity = po.District || po.Block || po.Name || '';

        setFormData((prev) => ({
          ...prev,
          state: resolvedState || prev.state,
          cityOrVillage: resolvedCity || prev.cityOrVillage
        }));
        clearFieldError('state');
        clearFieldError('cityOrVillage');
        setPincodeStatus({
          state: 'success',
          message: `Verified: ${[resolvedCity, resolvedState].filter(Boolean).join(', ')}`
        });
      } else {
        setPincodeStatus({
          state: 'error',
          message: preserveExistingOnFail
            ? 'Pincode not found in India Post directory; please confirm State and City/Village.'
            : 'Pincode not recognized. You can still enter State and City/Village manually.'
        });
      }
    } catch (err) {
      if (err.name === 'AbortError') return;
      setPincodeStatus({
        state: 'error',
        message: 'Unable to auto-fetch pincode details right now. Please enter State and City/Village manually.'
      });
    }

    if (resolveGeoFromPincode && !controller.signal.aborted && geoSourceRef.current !== 'gps') {
      const coords = await geocodePincodeLocation(pin, resolvedCity, resolvedState, controller.signal);
      if (coords && !controller.signal.aborted && geoSourceRef.current !== 'gps') {
        geoSourceRef.current = 'pincode';
        setFormData((prev) => ({ ...prev, geoLocation: coords }));
      }
    }
  };

  const handlePincodeChange = (e) => {
    const cleanPin = e.target.value.replace(/\D/g, '').slice(0, 6);
    if (geoSourceRef.current === 'pincode') {
      geoSourceRef.current = '';
    }
    setFormData((prev) => ({
      ...prev,
      pincode: cleanPin,
      geoLocation: geoSourceRef.current === 'gps' ? prev.geoLocation : ''
    }));
    clearFieldError('pincode');

    if (cleanPin.length === 6) {
      geoSourceRef.current = '';
      lookupPincode(cleanPin, { resolveGeoFromPincode: true });
    } else {
      if (pincodeAbortRef.current) {
        pincodeAbortRef.current.abort();
      }
      setPincodeStatus({ state: 'idle', message: '' });
    }
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    clearFieldError(field);
    if (submitError) setSubmitError('');
  };

  const reverseGeocodeCoordinates = async (lat, lon) => {
    // Primary: OpenStreetMap Nominatim
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
          lat
        )}&lon=${encodeURIComponent(lon)}&addressdetails=1`,
        { headers: { Accept: 'application/json' } }
      );
      if (res.ok) {
        const data = await res.json();
        const addr = data?.address || {};
        const postcode = (addr.postcode || '').replace(/\D/g, '').slice(0, 6);
        const state = addr.state || '';
        const city =
          addr.city ||
          addr.town ||
          addr.village ||
          addr.suburb ||
          addr.state_district ||
          addr.county ||
          '';

        if (postcode || state || city) {
          return { postcode, state, city };
        }
      }
    } catch {
      // Fallback below
    }

    // Secondary: BigDataCloud free client reverse-geocode
    try {
      const res = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${encodeURIComponent(
          lat
        )}&longitude=${encodeURIComponent(lon)}&localityLanguage=en`
      );
      if (res.ok) {
        const data = await res.json();
        const postcode = (data?.postcode || '').replace(/\D/g, '').slice(0, 6);
        const state = data?.principalSubdivision || '';
        const city = data?.city || data?.locality || '';
        return { postcode, state, city };
      }
    } catch {
      // Ignore
    }

    return { postcode: '', state: '', city: '' };
  };

  const handleDetectLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsStatus({
        state: 'error',
        message: 'GPS geolocation is not supported by your browser. Please enter your Pincode manually.'
      });
      return;
    }

    setGpsStatus({ state: 'loading', message: 'Detecting your GPS location...' });

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude.toFixed(6);
        const lon = position.coords.longitude.toFixed(6);
        const coordsString = `${lat}, ${lon}`;

        geoSourceRef.current = 'gps';
        setFormData((prev) => ({ ...prev, geoLocation: coordsString }));

        const resolved = await reverseGeocodeCoordinates(lat, lon);
        const validPin = /^\d{6}$/.test(resolved.postcode) ? resolved.postcode : '';

        setFormData((prev) => ({
          ...prev,
          geoLocation: coordsString,
          pincode: validPin || prev.pincode,
          state: resolved.state || prev.state,
          cityOrVillage: resolved.city || prev.cityOrVillage
        }));

        if (validPin) clearFieldError('pincode');
        if (resolved.state) clearFieldError('state');
        if (resolved.city) clearFieldError('cityOrVillage');

        if (validPin) {
          await lookupPincode(validPin, {
            preserveExistingOnFail: true,
            resolveGeoFromPincode: false
          });
        }

        setGpsStatus({
          state: 'success',
          message: validPin
            ? 'GPS location detected and address auto-filled. You may edit fields if needed.'
            : 'GPS coordinates captured. Please verify your Pincode, State, and City/Village below.'
        });
      },
      (geoErr) => {
        let errMessage = 'Unable to detect your location. Please enter your Pincode manually.';
        if (geoErr.code === geoErr.PERMISSION_DENIED) {
          errMessage = 'Location permission was denied. Please enter your Pincode manually.';
        } else if (geoErr.code === geoErr.TIMEOUT) {
          errMessage = 'Location request timed out. Please try again or enter your Pincode manually.';
        }
        setGpsStatus({ state: 'error', message: errMessage });
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
    );
  };

  const validateForm = () => {
    const fieldErrors = {};
    const orderedSummary = [];

    const addErr = (field, targetId, message) => {
      fieldErrors[field] = message;
      orderedSummary.push({ field, targetId, message });
    };

    if (!formData.fullName.trim()) {
      addErr('fullName', 'fullName', 'Enter your Full Name.');
    }

    const emailTrimmed = formData.registeredEmail.trim();
    if (!emailTrimmed) {
      addErr('registeredEmail', 'registeredEmail', 'Enter your Registered Email ID.');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      addErr('registeredEmail', 'registeredEmail', 'Enter a valid Registered Email ID.');
    }

    if (!/^\d{6}$/.test(formData.pincode.trim())) {
      addErr('pincode', 'pincode', 'Enter a valid 6-digit Pincode.');
    }

    if (!formData.state.trim()) {
      addErr('state', 'state', 'Enter your State.');
    }

    if (!formData.cityOrVillage.trim()) {
      addErr('cityOrVillage', 'cityOrVillage', 'Enter your City or Village.');
    }

    [...DELIVERY_QUESTIONS, ...SATISFACTION_QUESTIONS].forEach((q) => {
      if (!formData[q.id]) {
        addErr(q.id, `${q.id}-group`, `Please answer Question ${q.number.replace('.', '')}: ${q.shortLabel}.`);
      }
    });

    if (!formData.acknowledged) {
      addErr(
        'acknowledged',
        'ackCheckbox',
        'Confirm the Customer Acknowledgement statement before submitting.'
      );
    }

    setErrors(fieldErrors);
    setErrorList(orderedSummary);

    if (orderedSummary.length > 0) {
      requestAnimationFrame(() => {
        if (errorSummaryRef.current) {
          errorSummaryRef.current.focus();
          errorSummaryRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
      return false;
    }
    return true;
  };

  const resolveClientIpForSubmit = async () => {
    const cachedIpv4 = extractValidPublicIpv4(clientIpRef.current);
    if (cachedIpv4) return cachedIpv4;

    const resolved = await fetchPublicClientIp({ timeoutMs: 6000 });
    if (resolved) {
      clientIpRef.current = resolved;
      return resolved;
    }

    return extractValidPublicIp(clientIpRef.current);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!validateForm()) return;

    const accessKey = (
      import.meta.env.VITE_WEB3FORMS_CHECKOUT_KEY ||
      '1c05310c-d9e8-4686-95a2-8bde58311e7d'
    ).trim();

    if (!accessKey || accessKey === 'your_web3forms_checkout_key_here') {
      setSubmitError(
        'Web3Forms access key is not configured yet. Please set VITE_WEB3FORMS_CHECKOUT_KEY in your .env file and restart the server.'
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const ipAddress = await resolveClientIpForSubmit();
      if (!ipAddress) {
        setSubmitError(
          'Unable to verify your network connection for delivery confirmation. Please check your internet connection or disable strict ad/privacy blockers for this site, then try again.'
        );
        return;
      }

      let resolvedGeoLocation = formData.geoLocation;
      if (!resolvedGeoLocation && /^\d{6}$/.test(formData.pincode.trim())) {
        const geoController = new AbortController();
        const geoTimer = setTimeout(() => geoController.abort(), 3000);
        try {
          resolvedGeoLocation = await geocodePincodeLocation(
            formData.pincode.trim(),
            formData.cityOrVillage.trim(),
            formData.state.trim(),
            geoController.signal
          );
        } finally {
          clearTimeout(geoTimer);
        }
        if (resolvedGeoLocation) {
          geoSourceRef.current = 'pincode';
          setFormData((prev) => ({ ...prev, geoLocation: resolvedGeoLocation }));
        }
      }

      const studentEmail = formData.registeredEmail.trim();
      const studentName = formData.fullName.trim();
      const portalUrl =
        typeof window !== 'undefined'
          ? `${window.location.origin}${window.location.pathname}`
          : 'https://isuccessnode.com/feedback';

      const submissionTimestamp = new Date().toLocaleString('en-IN', {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });

      const acknowledgementValue = `${ACKNOWLEDGEMENT_TEXT} (Confirmed & Agreed)`;
      const closingMessage =
        'Thank You for Choosing ISUCCESSNODE! Your feedback matters to us. We appreciate your trust and look forward to supporting your learning journey.';
      const companyPledge =
        'ISUCCESSNODE - Committed to Transparent Service Delivery & Learner Satisfaction.';

      // Field order and snake_case keys match Web3Forms email template in email.MD
      const payload = {
        access_key: accessKey,
        subject: `Customer Service Delivery & Feedback - ${studentName}`,
        from_name: studentEmail,
        replyto: studentEmail,
        email: studentEmail,
        submission_portal: 'ISUCCESSNODE Official Service Delivery Confirmation & Feedback Portal',
        submission_portal_url: portalUrl,
        client_ip_address: ipAddress,
        geo_location: resolvedGeoLocation || 'Not provided',
        student_full_name: studentName,
        registered_email: studentEmail,
        pincode: formData.pincode.trim(),
        state: formData.state.trim(),
        city_or_village: formData.cityOrVillage.trim(),
        q4_gst_invoice_received: formData.q4,
        q5_pdf_study_materials_received: formData.q5,
        q6_video_lecture_access_received: formData.q6,
        q7_all_services_accessed: formData.q7,
        q8_require_extra_help_guidance: formData.q8,
        q9_overall_experience: formData.q9,
        q10_speed_and_efficiency: formData.q10,
        q11_communication_and_support: formData.q11,
        q12_feedback_comments: formData.q12.trim() || 'No additional comments provided',
        customer_acknowledgement: acknowledgementValue,
        thank_you_closing_message: closingMessage,
        company_pledge: companyPledge,
        submission_timestamp: submissionTimestamp
      };

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        const referenceId = `ISN-FB-${Date.now().toString().slice(-6)}`;
        setSubmittedReceipt({
          referenceId,
          timestamp: submissionTimestamp,
          studentName,
          registeredEmail: studentEmail,
          pincode: formData.pincode.trim(),
          state: formData.state.trim(),
          cityOrVillage: formData.cityOrVillage.trim()
        });
        setErrorList([]);
        setErrors({});

        requestAnimationFrame(() => {
          topContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      } else {
        setSubmitError(result?.message || 'Submission could not be completed. Please try again.');
      }
    } catch {
      setSubmitError('Network error while submitting your confirmation. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    geoSourceRef.current = '';
    setFormData(INITIAL_FORM_STATE);
    setErrors({});
    setErrorList([]);
    setPincodeStatus({ state: 'idle', message: '' });
    setGpsStatus({ state: 'idle', message: '' });
    setSubmitError('');
    setSubmittedReceipt(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="feedback-page" ref={topContainerRef}>
      {/* 1. Dark Navy Hero Banner */}
      <header className="feedback-hero">
        <div className="feedback-hero-inner">
          <span className="feedback-hero-badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            ISUCCESSNODE • QUALITY ASSURANCE
          </span>
          <h1 className="feedback-hero-title">CUSTOMER SERVICE DELIVERY &amp; FEEDBACK FORM</h1>
          <p className="feedback-hero-subtitle">
            Official Delivery Confirmation &amp; Quality Assurance Protocol
          </p>
        </div>
      </header>

      <div className="feedback-main">
        {/* Dear Learner Welcome Card */}
        <section className="fb-card fb-welcome-card" aria-label="Welcome message">
          <div className="fb-welcome-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="fb-welcome-body">
            <h2>Dear Learner,</h2>
            <p>
              Thank you for choosing <strong>ISUCCESSNODE</strong>. This official confirmation form helps us verify
              the complete delivery of your GST Invoice, PDF Study Materials, and Video Lecture Access while
              maintaining transparent service delivery records for your learning journey.
            </p>
          </div>
        </section>

        {/* Inline Verified Receipt Card upon successful submission */}
        {submittedReceipt ? (
          <section className="fb-receipt-card" aria-live="polite" aria-label="Verified submission receipt">
            <div className="fb-receipt-top">
              <div>
                <span className="fb-receipt-badge">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  VERIFIED DELIVERY RECEIPT
                </span>
                <h2 className="fb-receipt-title">Delivery Confirmation Recorded Successfully</h2>
                <p className="fb-receipt-sub">
                  Your service delivery status and feedback have been logged with ISUCCESSNODE Quality Assurance.
                </p>
              </div>
              <div className="fb-receipt-ref-box">
                <span className="fb-receipt-ref-label">Confirmation Reference</span>
                <span className="fb-receipt-ref-id">{submittedReceipt.referenceId}</span>
              </div>
            </div>

            <div className="fb-receipt-meta-grid">
              <div>
                <span className="fb-meta-label">Student Full Name</span>
                <span className="fb-meta-val">{submittedReceipt.studentName}</span>
              </div>
              <div>
                <span className="fb-meta-label">Registered Email ID</span>
                <span className="fb-meta-val">{submittedReceipt.registeredEmail}</span>
              </div>
              <div>
                <span className="fb-meta-label">Verified Location</span>
                <span className="fb-meta-val">
                  {submittedReceipt.cityOrVillage}, {submittedReceipt.state} - {submittedReceipt.pincode}
                </span>
              </div>
              <div>
                <span className="fb-meta-label">Submission Timestamp</span>
                <span className="fb-meta-val">{submittedReceipt.timestamp}</span>
              </div>
            </div>

            <div className="fb-receipt-actions">
              <button type="button" className="fb-btn-secondary" onClick={handleResetForm}>
                Submit Another Response
              </button>
              <Link to="/" className="fb-btn-secondary">
                Back to Home
              </Link>
            </div>
          </section>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {/* Error Summary Box */}
            {errorList.length > 0 && (
              <div
                ref={errorSummaryRef}
                role="alert"
                tabIndex={-1}
                aria-labelledby="fb-error-summary-title"
                className="fb-error-summary"
                style={{ marginBottom: '1.5rem' }}
              >
                <h2 id="fb-error-summary-title" className="fb-error-summary-title">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" strokeLinecap="round" />
                    <line x1="12" y1="16" x2="12.01" y2="16" strokeLinecap="round" />
                  </svg>
                  Please review the following fields ({errorList.length})
                </h2>
                <ul>
                  {errorList.map((item) => (
                    <li key={item.field}>
                      <a
                        href={`#${item.targetId}`}
                        onClick={(ev) => {
                          ev.preventDefault();
                          const el = document.getElementById(item.targetId);
                          if (el) {
                            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            if (typeof el.focus === 'function') {
                              el.focus({ preventScroll: true });
                            }
                          }
                        }}
                      >
                        {item.message}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* 2. Location Verification Card */}
              <section className="fb-card" aria-labelledby="location-heading">
                <div className="fb-card-header">
                  <div>
                    <span className="fb-section-tag">Address &amp; Geo Check</span>
                    <h2 id="location-heading" className="fb-card-title">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1e40af" strokeWidth="2.2" aria-hidden="true">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeLinecap="round" strokeLinejoin="round" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      Location Verification
                    </h2>
                    <p className="fb-card-desc">
                      Enter your 6-digit Pincode to auto-fill State and City/Village, or use GPS detection.
                    </p>
                  </div>

                  <button
                    type="button"
                    className="fb-gps-btn"
                    onClick={handleDetectLocation}
                    disabled={gpsStatus.state === 'loading'}
                  >
                    {gpsStatus.state === 'loading' ? (
                      <>
                        <svg className="fb-spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                          <circle cx="12" cy="12" r="9" strokeOpacity="0.25" />
                          <path d="M12 3a9 9 0 0 1 9 9" strokeLinecap="round" />
                        </svg>
                        Detecting...
                      </>
                    ) : (
                      <>
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                          <circle cx="12" cy="12" r="3" />
                          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" strokeLinecap="round" />
                          <circle cx="12" cy="12" r="8" strokeOpacity="0.45" />
                        </svg>
                        Detect Location
                      </>
                    )}
                  </button>
                </div>

                <div className="fb-grid-3">
                  <div className="fb-field">
                    <label htmlFor="pincode" className="fb-label">
                      Pincode<span className="fb-required">*</span>
                    </label>
                    <input
                      id="pincode"
                      name="pincode"
                      type="text"
                      inputMode="numeric"
                      autoComplete="postal-code"
                      maxLength={6}
                      placeholder="e.g. 560032"
                      value={formData.pincode}
                      onChange={handlePincodeChange}
                      className={`fb-input ${errors.pincode ? 'has-error' : ''}`}
                      aria-invalid={Boolean(errors.pincode)}
                      aria-describedby={errors.pincode ? 'pincode-error' : 'pincode-helper'}
                      required
                    />
                    {errors.pincode ? (
                      <span id="pincode-error" className="fb-field-error">
                        {errors.pincode}
                      </span>
                    ) : (
                      <span
                        id="pincode-helper"
                        className={`fb-helper ${pincodeStatus.state === 'success' ? 'is-success' : ''}`}
                      >
                        {pincodeStatus.message || '6-digit Indian postal code'}
                      </span>
                    )}
                  </div>

                  <div className="fb-field">
                    <label htmlFor="state" className="fb-label">
                      State<span className="fb-required">*</span>
                    </label>
                    <input
                      id="state"
                      name="state"
                      type="text"
                      autoComplete="address-level1"
                      placeholder="e.g. Karnataka"
                      value={formData.state}
                      onChange={(e) => handleInputChange('state', e.target.value)}
                      className={`fb-input ${errors.state ? 'has-error' : ''}`}
                      aria-invalid={Boolean(errors.state)}
                      aria-describedby={errors.state ? 'state-error' : undefined}
                      required
                    />
                    {errors.state && (
                      <span id="state-error" className="fb-field-error">
                        {errors.state}
                      </span>
                    )}
                  </div>

                  <div className="fb-field">
                    <label htmlFor="cityOrVillage" className="fb-label">
                      City / Village<span className="fb-required">*</span>
                    </label>
                    <input
                      id="cityOrVillage"
                      name="cityOrVillage"
                      type="text"
                      autoComplete="address-level2"
                      placeholder="e.g. Bangalore"
                      value={formData.cityOrVillage}
                      onChange={(e) => handleInputChange('cityOrVillage', e.target.value)}
                      className={`fb-input ${errors.cityOrVillage ? 'has-error' : ''}`}
                      aria-invalid={Boolean(errors.cityOrVillage)}
                      aria-describedby={errors.cityOrVillage ? 'city-error' : undefined}
                      required
                    />
                    {errors.cityOrVillage && (
                      <span id="city-error" className="fb-field-error">
                        {errors.cityOrVillage}
                      </span>
                    )}
                  </div>
                </div>

                {gpsStatus.state !== 'idle' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`fb-status-banner ${
                      gpsStatus.state === 'success'
                        ? 'success'
                        : gpsStatus.state === 'error'
                        ? 'error'
                        : 'info'
                    }`}
                  >
                    {gpsStatus.message}
                  </div>
                )}
              </section>

              {/* SECTION 1: STUDENT DETAILS */}
              <section className="fb-card" aria-labelledby="section1-heading">
                <div className="fb-card-header">
                  <div>
                    <span className="fb-section-tag">Section 1</span>
                    <h2 id="section1-heading" className="fb-card-title">
                      STUDENT DETAILS
                    </h2>
                    <p className="fb-card-desc">
                      Provide the learner name and email address used during your ISUCCESSNODE enrollment.
                    </p>
                  </div>
                </div>

                <div className="fb-grid-2">
                  <div className="fb-field">
                    <label htmlFor="fullName" className="fb-label">
                      Full Name<span className="fb-required">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      className={`fb-input ${errors.fullName ? 'has-error' : ''}`}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      required
                    />
                    {errors.fullName && (
                      <span id="fullName-error" className="fb-field-error">
                        {errors.fullName}
                      </span>
                    )}
                  </div>

                  <div className="fb-field">
                    <label htmlFor="registeredEmail" className="fb-label">
                      Registered Email ID<span className="fb-required">*</span>
                    </label>
                    <input
                      id="registeredEmail"
                      name="registeredEmail"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={formData.registeredEmail}
                      onChange={(e) => handleInputChange('registeredEmail', e.target.value)}
                      className={`fb-input ${errors.registeredEmail ? 'has-error' : ''}`}
                      aria-invalid={Boolean(errors.registeredEmail)}
                      aria-describedby={errors.registeredEmail ? 'registeredEmail-error' : undefined}
                      required
                    />
                    {errors.registeredEmail && (
                      <span id="registeredEmail-error" className="fb-field-error">
                        {errors.registeredEmail}
                      </span>
                    )}
                  </div>
                </div>
              </section>

              {/* SECTION 2: SERVICE DELIVERY CONFIRMATION */}
              <section className="fb-card" aria-labelledby="section2-heading">
                <div className="fb-card-header">
                  <div>
                    <span className="fb-section-tag">Section 2</span>
                    <h2 id="section2-heading" className="fb-card-title">
                      SERVICE DELIVERY CONFIRMATION
                    </h2>
                    <p className="fb-card-desc">
                      Please select the option that accurately reflects your delivery and portal access status.
                    </p>
                  </div>
                </div>

                <div className="fb-questions-stack">
                  {DELIVERY_QUESTIONS.map((q) => (
                    <RadioPillQuestion
                      key={q.id}
                      question={q}
                      value={formData[q.id]}
                      onChange={handleInputChange}
                      error={errors[q.id]}
                    />
                  ))}
                </div>
              </section>

              {/* SECTION 3: SERVICE QUALITY & SATISFACTION */}
              <section className="fb-card" aria-labelledby="section3-heading">
                <div className="fb-card-header">
                  <div>
                    <span className="fb-section-tag">Section 3</span>
                    <h2 id="section3-heading" className="fb-card-title">
                      SERVICE QUALITY &amp; SATISFACTION
                    </h2>
                    <p className="fb-card-desc">
                      Share your experience with our delivery speed, support team, and overall service quality.
                    </p>
                  </div>
                </div>

                <div className="fb-questions-stack">
                  {SATISFACTION_QUESTIONS.map((q) => (
                    <RadioPillQuestion
                      key={q.id}
                      question={q}
                      value={formData[q.id]}
                      onChange={handleInputChange}
                      error={errors[q.id]}
                    />
                  ))}

                  <div className="fb-field">
                    <label htmlFor="q12-feedback" className="fb-label" style={{ fontSize: '0.98rem', fontWeight: 700 }}>
                      <span className="fb-q-num" style={{ marginRight: '0.4rem' }}>
                        12.
                      </span>
                      Got a FEEDBACK? We are all ears..
                    </label>
                    <textarea
                      id="q12-feedback"
                      name="q12"
                      className="fb-textarea"
                      placeholder="Share suggestions, praise, or any assistance you need from our team..."
                      value={formData.q12}
                      onChange={(e) => handleInputChange('q12', e.target.value)}
                    />
                  </div>
                </div>
              </section>

              {/* SECTION 4: CUSTOMER ACKNOWLEDGEMENT */}
              <section className="fb-card" aria-labelledby="section4-heading">
                <div className="fb-card-header">
                  <div>
                    <span className="fb-section-tag">Section 4</span>
                    <h2 id="section4-heading" className="fb-card-title">
                      CUSTOMER ACKNOWLEDGEMENT
                    </h2>
                  </div>
                </div>

                <label
                  htmlFor="ackCheckbox"
                  className={`fb-ack-label ${formData.acknowledged ? 'is-checked' : ''} ${
                    errors.acknowledged ? 'has-error' : ''
                  }`}
                >
                  <input
                    id="ackCheckbox"
                    type="checkbox"
                    className="fb-ack-checkbox"
                    checked={formData.acknowledged}
                    onChange={(e) => handleInputChange('acknowledged', e.target.checked)}
                    aria-invalid={Boolean(errors.acknowledged)}
                    aria-describedby={errors.acknowledged ? 'ack-error' : undefined}
                  />
                  <span className="fb-ack-text">{ACKNOWLEDGEMENT_TEXT}</span>
                </label>

                {errors.acknowledged && (
                  <p id="ack-error" className="fb-field-error" role="alert" style={{ marginTop: '0.6rem' }}>
                    {errors.acknowledged}
                  </p>
                )}

                {submitError && (
                  <div className="fb-status-banner error" role="alert">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" strokeLinecap="round" />
                      <line x1="12" y1="16" x2="12.01" y2="16" strokeLinecap="round" />
                    </svg>
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="fb-submit-wrap">
                  <span className="fb-submit-note">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#047857" strokeWidth="2.2" aria-hidden="true">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" strokeLinecap="round" />
                    </svg>
                    Verified delivery record for quality assurance
                  </span>

                  <button type="submit" className="fb-submit-btn" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <svg className="fb-spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                          <circle cx="12" cy="12" r="9" strokeOpacity="0.25" />
                          <path d="M12 3a9 9 0 0 1 9 9" strokeLinecap="round" />
                        </svg>
                        Submitting Confirmation...
                      </>
                    ) : (
                      <>
                        Submit Confirmation &amp; Feedback
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                          <line x1="5" y1="12" x2="19" y2="12" strokeLinecap="round" />
                          <polyline points="12 5 19 12 12 19" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </section>
            </div>
          </form>
        )}

        {/* 4. Closing Box Message */}
        <section className="fb-closing-card" aria-label="Closing message">
          <div className="fb-closing-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path
                d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h3>Thank You for Choosing Us!</h3>
          <p>
            Your feedback matters to us. We appreciate your trust and look forward to supporting your learning journey.
          </p>
          <span className="fb-closing-pledge">
            ISUCCESSNODE — Committed to Transparent Service Delivery &amp; Learner Satisfaction.
          </span>
        </section>
      </div>
    </div>
  );
}

