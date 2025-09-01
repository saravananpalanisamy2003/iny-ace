<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require_once __DIR__ . "/db.php"; // DB connection
require_once __DIR__ . "/vendor/autoload.php"; // PHPMailer autoload

// Enable error reporting for debugging (remove in production)
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Set CORS headers to allow requests from your frontend
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: https://inymartacademy.com'); // Restrict to your domain in production
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// Function to sanitize input data
function sanitizeInput($data) {
    return htmlspecialchars(strip_tags(trim($data)), ENT_QUOTES, 'UTF-8');
}

// Log function for debugging
function logMessage($message) {
    $logFile = __DIR__ . '/contact_submission.log';
    $timestamp = date('Y-m-d H:i:s'); // Current date and time: 12:44 PM IST, September 01, 2025
    file_put_contents($logFile, "[$timestamp] $message\n", FILE_APPEND);
}

// Initialize response array
$response = ['success' => false, 'message' => ''];

// Log raw request details
logMessage('Request Method: ' . $_SERVER['REQUEST_METHOD']);
logMessage('Content-Type: ' . (isset($_SERVER['CONTENT_TYPE']) ? $_SERVER['CONTENT_TYPE'] : 'Not set'));
logMessage('Raw POST data: ' . file_get_contents('php://input')); // Capture raw input
logMessage('$_POST array: ' . print_r($_POST, true)); // Log the $_POST array

// Check if the request is POST
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Retrieve and sanitize form data
    $name = isset($_POST['name']) ? sanitizeInput($_POST['name']) : '';
    $reason = isset($_POST['reason']) ? sanitizeInput($_POST['reason']) : '';
    $mobile = isset($_POST['mobile']) ? sanitizeInput($_POST['mobile']) : '';
    $email = isset($_POST['email']) ? filter_var($_POST['email'], FILTER_SANITIZE_EMAIL) : '';
    $message = isset($_POST['message']) ? sanitizeInput($_POST['message']) : '';

    // Log individual fields
    logMessage("name: $name, reason: $reason, mobile: $mobile, email: $email, message: $message");

    // Validate inputs
    if (empty($name) || empty($reason) || empty($mobile) || empty($email) || empty($message)) {
        $response['message'] = 'All fields are required.';
        logMessage('Validation failed: One or more fields are empty');
        echo json_encode($response);
        exit;
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $response['message'] = 'Invalid email format.';
        logMessage('Validation failed: Invalid email - ' . $email);
        echo json_encode($response);
        exit;
    }

    // Initialize PHPMailer
    $mail = new PHPMailer(true);

    try {
        // Server settings
        $mail->isSMTP();
        $mail->Host = 'smtp.gmail.com';
        $mail->SMTPAuth = true;
        $mail->Username = 'inymartacademy@gmail.com'; // Corrected username
        $mail->Password = 'pylg qqpq drem zhej'; // App-specific password
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = 587;

        // Recipients
        $mail->setFrom('digitalmarketing@inymart.in', 'Contact Form');
        $mail->addAddress('inymart@gmail.com');
        $mail->addReplyTo($email, $name);

        // Content
        $mail->isHTML(true);
        $mail->Subject = 'New Contact Form Submission: ' . $reason;
        $mail->Body = "
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> {$name}</p>
            <p><strong>Reason:</strong> {$reason}</p>
            <p><strong>Mobile:</strong> {$mobile}</p>
            <p><strong>Email:</strong> {$email}</p>
            <p><strong>Message:</strong><br>" . nl2br($message) . "</p>
        ";
        $mail->AltBody = "Name: {$name}\nReason: {$reason}\nMobile: {$mobile}\nEmail: {$email}\nMessage: {$message}";

        // Send email
        $mail->send();
        $response['success'] = true;
        $response['message'] = 'Thank you for your message! We will get back to you soon.';
        logMessage('Email sent successfully to ' . $email);
    } catch (Exception $e) {
        $response['message'] = "Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
        logMessage('Mailer error: ' . $mail->ErrorInfo);
    }
} else {
    $response['message'] = 'Invalid request method.';
    logMessage('Invalid request method: ' . $_SERVER['REQUEST_METHOD']);
}

// Return JSON response
echo json_encode($response);
?>