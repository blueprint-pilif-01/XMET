<?php
/**
 * XMET Contact Form Email Handler with SMTP
 * Sends configurator form submissions via Gmail SMTP
 */

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);
ini_set('log_errors', 1);

// Log file for debugging (if server allows)
$logFile = __DIR__ . '/email-debug.log';

function logDebug($message) {
    global $logFile;
    $timestamp = date('Y-m-d H:i:s');
    @file_put_contents($logFile, "[$timestamp] $message\n", FILE_APPEND);
}

logDebug("=== Email request started ===");

// Load PHPMailer
require_once __DIR__ . '/PHPMailer/PHPMailer.php';
require_once __DIR__ . '/PHPMailer/SMTP.php';
require_once __DIR__ . '/PHPMailer/Exception.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

// CORS headers for local API
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json; charset=utf-8');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    logDebug("OPTIONS request received");
    http_response_code(200);
    exit;
}

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    logDebug("Invalid method: " . $_SERVER['REQUEST_METHOD']);
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

logDebug("POST request received");

// Get JSON input
$input = file_get_contents('php://input');
logDebug("Raw input: " . substr($input, 0, 200));

$data = json_decode($input, true);
logDebug("Decoded data: " . print_r($data, true));

// Validate required fields
if (!$data || !isset($data['name']) || !isset($data['email']) || !isset($data['phone'])) {
    logDebug("Validation failed - missing required fields");
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Missing required fields']);
    exit;
}

logDebug("Validation passed");

// Sanitize inputs
$name = filter_var($data['name'], FILTER_SANITIZE_STRING);
$email = filter_var($data['email'], FILTER_SANITIZE_EMAIL);
$phone = filter_var($data['phone'], FILTER_SANITIZE_STRING);
$location = isset($data['location']) ? filter_var($data['location'], FILTER_SANITIZE_STRING) : '';
$message = isset($data['message']) ? $data['message'] : '';

// Validate email format
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    logDebug("Email validation failed: " . $email);
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid email format']);
    exit;
}

logDebug("Email validated: " . $email);

// SMTP Configuration - Hostico Mail Server
$smtpHost = 'mail.garduri-xmet.ro';
$smtpPort = 465; // SSL
$smtpUsername = 'contact@garduri-xmet.ro';
$smtpPassword = 'Qmwzfxxsfpsd5!';
$recipientEmail = 'comenzi@xmet.ro';

// Build email body
$emailBody = "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
$emailBody .= "   NOUĂ CERERE CONFIGURATOR XMET\n";
$emailBody .= "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n";
$emailBody .= "👤 NUME: {$name}\n";
$emailBody .= "📧 EMAIL: {$email}\n";
$emailBody .= "📞 TELEFON: {$phone}\n";
$emailBody .= "📍 LOCAȚIE: {$location}\n\n";
$emailBody .= "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
$emailBody .= "   DETALII CONFIGURAȚIE\n";
$emailBody .= "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n";
$emailBody .= $message . "\n\n";
$emailBody .= "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";
$emailBody .= "Trimis de pe garduri-xmet.ro\n";
$emailBody .= "Data: " . date('Y-m-d H:i:s') . "\n";
$emailBody .= "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n";

logDebug("Initializing PHPMailer with SMTP...");

try {
    // Create PHPMailer instance
    $mail = new PHPMailer(true);

    // Server settings
    $mail->isSMTP();
    $mail->Host       = $smtpHost;
    $mail->SMTPAuth   = true;
    $mail->Username   = $smtpUsername;
    $mail->Password   = $smtpPassword;
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS; // Changed to SMTPS for port 465
    $mail->Port       = $smtpPort;
    $mail->CharSet    = 'UTF-8';
    $mail->SMTPOptions = array(
        'ssl' => array(
            'verify_peer' => false,
            'verify_peer_name' => false,
            'allow_self_signed' => true
        )
    );

    // Enable verbose debug output (optional, comment out in production)
    // $mail->SMTPDebug = SMTP::DEBUG_SERVER;

    logDebug("SMTP configured - Host: {$smtpHost}, Port: {$smtpPort}");

    // --- 1) Email to XMET (internal order) ---
    $mail->setFrom('contact@garduri-xmet.ro', 'XMET Configurator');
    $mail->addAddress($recipientEmail, 'XMET Comenzi');
    $mail->addAddress('contact@garduri-xmet.ro', 'XMET Contact');
    $mail->addReplyTo($email, $name);

    $mail->isHTML(false);
    $mail->Subject = '🔔 Cerere Configurator XMET - ' . $name;
    $mail->Body    = $emailBody;

    logDebug("Sending internal order email to XMET...");
    $mail->send();
    logDebug("SUCCESS: Internal email sent to XMET");

    // --- 2) Confirmation email to customer ---
    $customerMail = new PHPMailer(true);
    $customerMail->isSMTP();
    $customerMail->Host       = $smtpHost;
    $customerMail->SMTPAuth   = true;
    $customerMail->Username   = $smtpUsername;
    $customerMail->Password   = $smtpPassword;
    $customerMail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
    $customerMail->Port       = $smtpPort;
    $customerMail->CharSet    = 'UTF-8';
    $customerMail->SMTPOptions = array(
        'ssl' => array(
            'verify_peer' => false,
            'verify_peer_name' => false,
            'allow_self_signed' => true
        )
    );

    $customerMail->setFrom('contact@garduri-xmet.ro', 'XMET Garduri & Porți');
    $customerMail->addAddress($email, $name);
    $customerMail->addReplyTo('comenzi@xmet.ro', 'XMET Comenzi');

    $customerMail->isHTML(true);
    $customerMail->Subject = 'Confirmare cerere - XMET Garduri & Porți din Aluminiu';

    $customerBody = '
    <div style="font-family: Arial, Helvetica, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
        <div style="background: linear-gradient(135deg, #f59e0b, #d97706); padding: 30px; text-align: center; border-radius: 12px 12px 0 0;">
            <h1 style="color: #fff; margin: 0; font-size: 24px;">XMET</h1>
            <p style="color: rgba(255,255,255,0.9); margin: 8px 0 0; font-size: 14px;">Garduri &amp; Porți din Aluminiu</p>
        </div>

        <div style="background: #ffffff; padding: 30px; border: 1px solid #e5e7eb; border-top: none;">
            <h2 style="color: #1f2937; margin: 0 0 16px;">Bună, ' . htmlspecialchars($name) . '!</h2>
            <p style="line-height: 1.6; margin: 0 0 20px;">
                Îți mulțumim pentru cererea trimisă prin configuratorul nostru.
                Am primit toate detaliile și echipa noastră le va analiza în cel mai scurt timp.
            </p>

            <div style="background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px; margin: 0 0 20px;">
                <h3 style="color: #374151; margin: 0 0 12px; font-size: 15px;">📋 Rezumatul cererii tale:</h3>
                <pre style="font-family: Arial, Helvetica, sans-serif; font-size: 13px; line-height: 1.6; white-space: pre-wrap; margin: 0; color: #4b5563;">' . htmlspecialchars($message) . '</pre>
            </div>

            <p style="line-height: 1.6; margin: 0 0 20px;">
                <strong>Ce urmează:</strong><br>
                Un consultant XMET te va contacta în maxim <strong>24 de ore</strong> pentru a discuta detaliile
                și a-ți oferi o ofertă personalizată.
            </p>

            <div style="background: #fffbeb; border-left: 4px solid #f59e0b; padding: 16px; border-radius: 0 8px 8px 0; margin: 0 0 20px;">
                <p style="margin: 0; font-size: 14px; color: #92400e;">
                    <strong>Ai întrebări între timp?</strong><br>
                    📞 <a href="tel:+40758415142" style="color: #d97706;">0758 415 142</a><br>
                    📧 <a href="mailto:comenzi@xmet.ro" style="color: #d97706;">comenzi@xmet.ro</a>
                </p>
            </div>
        </div>

        <div style="background: #f3f4f6; padding: 20px; text-align: center; border-radius: 0 0 12px 12px; border: 1px solid #e5e7eb; border-top: none;">
            <p style="margin: 0; font-size: 12px; color: #9ca3af;">
                Acest email a fost trimis automat de pe
                <a href="https://garduri-xmet.ro" style="color: #d97706;">garduri-xmet.ro</a>
            </p>
        </div>
    </div>';

    $customerMail->Body    = $customerBody;
    $customerMail->AltBody = "Bună, {$name}!\n\nÎți mulțumim pentru cererea trimisă prin configuratorul XMET.\nAm primit toate detaliile și echipa noastră te va contacta în maxim 24 de ore.\n\nRezumatul cererii:\n{$message}\n\nContact: 0758 415 142 / comenzi@xmet.ro\n\ngarduri-xmet.ro";

    logDebug("Sending confirmation email to customer: {$email}");
    $customerMail->send();
    logDebug("SUCCESS: Confirmation email sent to customer");

    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Emails sent successfully to XMET and customer'
    ]);

} catch (Exception $e) {
    logDebug("FAILED: PHPMailer Exception - " . $e->getMessage());
    logDebug("Error info: " . (isset($mail) ? $mail->ErrorInfo : 'N/A'));
    logDebug("Stack trace: " . $e->getTraceAsString());

    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Failed to send email',
        'details' => $e->getMessage(),
        'error_info' => isset($mail) ? $mail->ErrorInfo : 'PHPMailer not initialized',
        'line' => $e->getLine(),
        'file' => basename($e->getFile())
    ]);
}

logDebug("=== Email request completed ===");
