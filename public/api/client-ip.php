<?php
/**
 * Client IP Reflection Endpoint for cPanel / Apache / PHP
 * Reads real visitor IP behind proxies/CDNs for delivery verification (preferring IPv4).
 */

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

function extractValidPublicIp($raw, $flags = 0) {
    if (empty($raw)) {
        return '';
    }
    $parts = explode(',', (string)$raw);
    foreach ($parts as $part) {
        $candidate = trim($part);
        if (stripos($candidate, '::ffff:') === 0) {
            $candidate = substr($candidate, 7);
        }
        if (filter_var($candidate, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE | $flags)) {
            return $candidate;
        }
    }
    return '';
}

$headerCandidates = [
    $_SERVER['HTTP_CF_CONNECTING_IP'] ?? '',
    $_SERVER['HTTP_TRUE_CLIENT_IP'] ?? '',
    $_SERVER['HTTP_X_REAL_IP'] ?? '',
    $_SERVER['HTTP_X_FORWARDED_FOR'] ?? '',
    $_SERVER['HTTP_CLIENT_IP'] ?? '',
    $_SERVER['REMOTE_ADDR'] ?? ''
];

$resolvedIp = '';
foreach ($headerCandidates as $candidate) {
    $resolvedIp = extractValidPublicIp($candidate, FILTER_FLAG_IPV4);
    if ($resolvedIp !== '') {
        break;
    }
}

if ($resolvedIp === '') {
    foreach ($headerCandidates as $candidate) {
        $resolvedIp = extractValidPublicIp($candidate);
        if ($resolvedIp !== '') {
            break;
        }
    }
}

echo json_encode(['ip' => $resolvedIp]);
