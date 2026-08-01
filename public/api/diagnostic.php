<?php
/**
 * Diagnostic complet pentru email SMTP
 */

error_reporting(E_ALL);
ini_set('display_errors', 1);

header('Content-Type: text/html; charset=utf-8');

echo "<h1>🔍 Diagnostic Email SMTP - XMET</h1>";
echo "<pre>";

// 1. PHP Version
echo "1. Versiune PHP: " . phpversion() . "\n\n";

// 2. OpenSSL Support
echo "2. OpenSSL Support:\n";
if (extension_loaded('openssl')) {
    echo "   ✓ OpenSSL is enabled\n";
    echo "   Version: " . OPENSSL_VERSION_TEXT . "\n";
} else {
    echo "   ✗ OpenSSL is DISABLED - CRITICAL!\n";
}
echo "\n";

// 3. Socket Support
echo "3. Socket Support:\n";
if (function_exists('fsockopen')) {
    echo "   ✓ fsockopen is available\n";
} else {
    echo "   ✗ fsockopen is DISABLED\n";
}
echo "\n";

// 4. Test connection to Gmail SMTP
echo "4. Test conexiune la smtp.gmail.com:587...\n";
$errno = 0;
$errstr = '';
$socket = @fsockopen('smtp.gmail.com', 587, $errno, $errstr, 10);
if ($socket) {
    echo "   ✓ Conexiune reușită la port 587!\n";
    fclose($socket);
} else {
    echo "   ✗ EROARE la conexiune port 587\n";
    echo "   Error: [$errno] $errstr\n";
}
echo "\n";

// 5. Test connection to Gmail SMTP SSL
echo "5. Test conexiune la smtp.gmail.com:465...\n";
$socket = @fsockopen('smtp.gmail.com', 465, $errno, $errstr, 10);
if ($socket) {
    echo "   ✓ Conexiune reușită la port 465!\n";
    fclose($socket);
} else {
    echo "   ✗ EROARE la conexiune port 465\n";
    echo "   Error: [$errno] $errstr\n";
}
echo "\n";

// 6. Test SSL connection
echo "6. Test conexiune SSL la smtp.gmail.com:465...\n";
$context = stream_context_create([
    'ssl' => [
        'verify_peer' => false,
        'verify_peer_name' => false,
        'allow_self_signed' => true
    ]
]);
$socket = @stream_socket_client(
    'ssl://smtp.gmail.com:465',
    $errno,
    $errstr,
    10,
    STREAM_CLIENT_CONNECT,
    $context
);
if ($socket) {
    echo "   ✓ Conexiune SSL reușită!\n";
    fclose($socket);
} else {
    echo "   ✗ EROARE la conexiune SSL\n";
    echo "   Error: [$errno] $errstr\n";
}
echo "\n";

// 7. PHPMailer files
echo "7. Verificare fișiere PHPMailer:\n";
$files = [
    'PHPMailer/PHPMailer.php',
    'PHPMailer/SMTP.php',
    'PHPMailer/Exception.php'
];
foreach ($files as $file) {
    $path = __DIR__ . '/' . $file;
    if (file_exists($path)) {
        echo "   ✓ $file\n";
    } else {
        echo "   ✗ $file MISSING!\n";
    }
}
echo "\n";

// 8. Loaded PHP extensions
echo "8. Extensii PHP relevante:\n";
$extensions = ['openssl', 'sockets', 'hash', 'mbstring'];
foreach ($extensions as $ext) {
    if (extension_loaded($ext)) {
        echo "   ✓ $ext\n";
    } else {
        echo "   ✗ $ext - NOT LOADED\n";
    }
}
echo "\n";

// 9. Allow_url_fopen
echo "9. allow_url_fopen: " . (ini_get('allow_url_fopen') ? 'Enabled ✓' : 'Disabled ✗') . "\n\n";

// 10. DNS resolution
echo "10. Test DNS pentru smtp.gmail.com:\n";
$ip = gethostbyname('smtp.gmail.com');
if ($ip !== 'smtp.gmail.com') {
    echo "   ✓ DNS rezolvat: $ip\n";
} else {
    echo "   ✗ DNS nu poate fi rezolvat\n";
}
echo "\n";

echo "</pre>";

echo "<hr>";
echo "<h2>📝 Concluzii:</h2>";
echo "<ul>";

if (!extension_loaded('openssl')) {
    echo "<li><strong style='color:red;'>CRITICAL:</strong> OpenSSL nu este activat în PHP! Contactează hosting-ul.</li>";
}

if ($errno != 0) {
    echo "<li><strong style='color:red;'>EROARE:</strong> Nu se poate conecta la Gmail SMTP. Verifică firewall-ul.</li>";
} else {
    echo "<li><strong style='color:green;'>OK:</strong> Conexiunea la Gmail SMTP funcționează!</li>";
}

echo "</ul>";

echo "<p><a href='test-smtp.php'>Testează trimiterea unui email real →</a></p>";
?>
