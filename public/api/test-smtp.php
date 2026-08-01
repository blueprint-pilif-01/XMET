<?php
/**
 * SMTP Test - verifică dacă PHPMailer și SMTP funcționează
 */

error_reporting(E_ALL);
ini_set('display_errors', 1);

header('Content-Type: text/html; charset=utf-8');

echo "<h1>SMTP Test - XMET</h1>";
echo "<pre>";

// Step 1: Check if PHPMailer files exist
echo "1. Verificare fișiere PHPMailer...\n";
$files = [
    'PHPMailer/PHPMailer.php',
    'PHPMailer/SMTP.php',
    'PHPMailer/Exception.php'
];

foreach ($files as $file) {
    $path = __DIR__ . '/' . $file;
    if (file_exists($path)) {
        echo "   ✓ {$file} EXISTS\n";
    } else {
        echo "   ✗ {$file} MISSING!\n";
        die("Error: PHPMailer files not found!");
    }
}

// Step 2: Load PHPMailer
echo "\n2. Încărcare PHPMailer...\n";
try {
    require_once __DIR__ . '/PHPMailer/PHPMailer.php';
    require_once __DIR__ . '/PHPMailer/SMTP.php';
    require_once __DIR__ . '/PHPMailer/Exception.php';

    use PHPMailer\PHPMailer\PHPMailer;
    use PHPMailer\PHPMailer\SMTP;
    use PHPMailer\PHPMailer\Exception;

    echo "   ✓ PHPMailer loaded successfully\n";
} catch (Exception $e) {
    echo "   ✗ Error loading PHPMailer: " . $e->getMessage() . "\n";
    die();
}

// Step 3: Test SMTP connection
echo "\n3. Test conexiune SMTP...\n";
try {
    $mail = new PHPMailer(true);

    // SMTP settings - Try port 465 with SSL
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'blueprintstudioworks@gmail.com';
    $mail->Password   = 'syue jmqe kuqn qmwb';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS; // SSL on port 465
    $mail->Port       = 465;
    $mail->SMTPDebug  = 2; // Enable verbose debug output
    $mail->CharSet    = 'UTF-8';
    $mail->SMTPOptions = array(
        'ssl' => array(
            'verify_peer' => false,
            'verify_peer_name' => false,
            'allow_self_signed' => true
        )
    );

    echo "   Host: smtp.gmail.com\n";
    echo "   Port: 465 (SSL)\n";
    echo "   User: blueprintstudioworks@gmail.com\n";
    echo "   Attempting connection...\n\n";

    // Recipients
    $mail->setFrom('blueprintstudioworks@gmail.com', 'XMET Test');
    $mail->addAddress('comenzi@xmet.ro', 'XMET Test Recipient');

    // Content
    $mail->isHTML(false);
    $mail->Subject = 'Test SMTP - ' . date('Y-m-d H:i:s');
    $mail->Body    = "Acesta este un test SMTP.\n\nDacă primești acest email, SMTP funcționează corect!";

    // Send
    $mail->send();

    echo "\n   ✓ ✓ ✓ EMAIL TRIMIS CU SUCCES! ✓ ✓ ✓\n";
    echo "   Verifică inbox-ul la comenzi@xmet.ro\n";

} catch (Exception $e) {
    echo "\n   ✗ EROARE: " . $e->getMessage() . "\n";
    echo "   Error info: " . $mail->ErrorInfo . "\n";
}

echo "\n</pre>";
echo "<p><a href='javascript:location.reload()'>Reîncearcă testul</a></p>";
?>
