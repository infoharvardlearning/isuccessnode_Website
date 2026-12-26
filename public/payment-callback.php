<?php
/**
 * Gateway Callback Processor for cPanel / Apache
 * Handles POST callbacks from PayU and Easebuzz and safely redirects
 * to the React SPA with query parameters.
 */

// Gather all incoming POST and GET data
$params = !empty($_POST) ? $_POST : $_GET;

// Check transaction status
$status = strtolower($params['status'] ?? '');
$isFailure = (
    $status === 'failure' ||
    $status === 'cancel' ||
    $status === 'usercancelled' ||
    !empty($params['error'])
);

// Determine target path
$targetPath = $isFailure ? '/payment-failure' : '/payment-success';

// If requested URL was payment-failure explicitly
if (strpos($_SERVER['REQUEST_URI'] ?? '', 'payment-failure') !== false) {
    $targetPath = '/payment-failure';
}

// Build query string
$queryString = http_build_query($params);
$redirectUrl = $targetPath . ($queryString ? ('?' . $queryString) : '');

// HTTP 303 See Other redirect ensures browser transitions to GET
header('Location: ' . $redirectUrl, true, 303);
exit();
