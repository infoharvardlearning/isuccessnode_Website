<?php
/**
 * Easebuzz Server-to-Server Initiate Endpoint for cPanel / Apache / PHP
 * ISUCCESSNODE Payment Integration
 */

// Allow CORS if needed
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Content-Type: application/json; charset=UTF-8');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 0, 'error' => 'Method not allowed. Please use POST.']);
    exit();
}

// Read raw JSON or POST data
$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);
if (!is_array($data)) {
    $data = $_POST;
}

// Easebuzz Merchant Credentials
$key = 'R4VX6O4VBZ';
$salt = 'XLFKJ9NYC8';
$initiateUrl = 'https://pay.easebuzz.in/payment/initiateLink';
$payBaseUrl = 'https://pay.easebuzz.in/pay/';

// Extract parameters
$txnid = !empty($data['txnid']) ? trim($data['txnid']) : ('EB_' . time() . '_' . substr(md5(mt_rand()), 0, 6));
$amount = number_format((float)($data['amount'] ?? 0), 2, '.', '');
$productinfo = substr(preg_replace('/[^a-zA-Z0-9 _-]/', ' ', $data['productinfo'] ?? 'ISUCCESSNODE Certification Course'), 0, 80);
$firstname = trim(preg_replace('/[^a-zA-Z0-9 ]/', '', $data['firstname'] ?? 'Student'));
$email = trim($data['email'] ?? 'student@example.com');
$phone = !empty($data['phone']) ? trim($data['phone']) : '9999999999';

// Auto-detect origin for callbacks if not supplied
$protocol = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? "https://" : "http://";
$host = $_SERVER['HTTP_HOST'] ?? 'localhost';
$surl = !empty($data['surl']) ? $data['surl'] : ($protocol . $host . '/payment-success');
$furl = !empty($data['furl']) ? $data['furl'] : ($protocol . $host . '/payment-failure');

// Calculate Easebuzz SHA-512 Hash
// Formula: key|txnid|amount|productinfo|firstname|email|udf1|udf2|udf3|udf4|udf5|udf6|udf7|udf8|udf9|udf10|salt
$hashString = "{$key}|{$txnid}|{$amount}|{$productinfo}|{$firstname}|{$email}|||||||||||{$salt}";
$hash = strtolower(hash('sha512', $hashString));

$postFields = [
    'key' => $key,
    'txnid' => $txnid,
    'amount' => $amount,
    'productinfo' => $productinfo,
    'firstname' => $firstname,
    'email' => $email,
    'phone' => $phone,
    'surl' => $surl,
    'furl' => $furl,
    'hash' => $hash
];

// Server-to-Server cURL request to Easebuzz API
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, $initiateUrl);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($postFields));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/x-www-form-urlencoded',
    'Accept: application/json'
]);
curl_setopt($ch, CURLOPT_TIMEOUT, 30);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);
curl_close($ch);

if ($curlError) {
    http_response_code(500);
    echo json_encode(['status' => 0, 'error' => 'cURL Error: ' . $curlError]);
    exit();
}

$result = json_decode($response, true);
if ($result && isset($result['status']) && $result['status'] == 1 && !empty($result['data'])) {
    $accessKey = $result['data'];
    echo json_encode([
        'status' => 1,
        'access_key' => $accessKey,
        'paymentUrl' => $payBaseUrl . $accessKey,
        'txnid' => $txnid
    ]);
} else {
    http_response_code(400);
    echo json_encode([
        'status' => 0,
        'error' => $result['data'] ?? ($result['error_desc'] ?? 'Failed to initiate Easebuzz payment.'),
        'raw' => $result
    ]);
}
