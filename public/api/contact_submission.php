<?php
// public/api/contact_submission.php

// Enable error reporting for development
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Set required headers for API access
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

// Include the database connection and PHPMailer
$conn = require_once __DIR__ . "/db.php";
require_once __DIR__ . "/vendor/autoload.php";

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// --- FIX: Read JSON data from the request body ---
// Modern JavaScript frontends send JSON, not POST data.
$data = json_decode(file_get_contents("php://input"), true);

// Check if JSON decoding was successful
if (json_last_error() !== JSON_ERROR_NONE) {
    http_response_code(400); // Bad Request
    echo json_encode(["success" => false, "message" => "Invalid JSON data received."]);
    exit;
}

// --- Sanitize and validate all inputs from the decoded JSON data ---
$name     = isset($data['name']) ? trim($data['name']) : '';
$reason   = isset($data['reason']) ? trim($data['reason']) : '';
$mobile   = isset($data['mobile']) ? trim($data['mobile']) : '';
$email    = isset($data['email']) ? filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL) : '';
$message  = isset($data['message']) ? trim($data['message']) : '';

// Validate inputs
if (empty($name) || empty($reason) || empty($mobile) || empty($message) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "All fields are required and email must be valid."]);
    exit;
}

// --- FEATURE: Save submission to the database first ---
try {
    // Assuming a table named 'contact_submissions'
    $stmt = $conn->prepare("
        INSERT INTO contact_submissions (name, reason, mobile, email, message)
        VALUES (?, ?, ?, ?, ?)
    ");
    // "sssss" means five string parameters
    $stmt->bind_param("sssss", $name, $reason, $mobile, $email, $message);
    $stmt->execute();
    $stmt->close();
} catch (Exception $e) {
    http_response_code(500);
    error_log("Contact Form DB Error: " . $e->getMessage());
    echo json_encode(["success" => false, "message" => "An error occurred while saving your message."]);
    exit;
}

// --- Send Email Notification ---
$mail = new PHPMailer(true);
try {
    // Server settings
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    // --- FIX: Username and From email must match for Gmail ---
    $mail->Username   = 'inymart@gmail.com';
    $mail->Password   = 'pylg qqpq drem zhej'; // Your App Password
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;

    // Recipients
    // The 'setFrom' address MUST match the authenticated 'Username'
    $mail->setFrom('inymart@gmail.com', 'Inymart Contact Form');
    $mail->addAddress('digitalmarketing@inymart.in');
     $mail->addAddress('hr@jobbycart.com');
      $mail->addAddress('inymart@gmail.com');
    $mail->addReplyTo($email, $name);

    // Content
    $mail->isHTML(true);
    $mail->Subject = 'New Contact Form Submission: ' . htmlspecialchars($reason);
    $mail->Body    = "
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> " . htmlspecialchars($name) . "</p>
        <p><strong>Reason for Contact:</strong> " . htmlspecialchars($reason) . "</p>
        <p><strong>Mobile:</strong> " . htmlspecialchars($mobile) . "</p>
        <p><strong>Email:</strong> " . htmlspecialchars($email) . "</p>
        <p><strong>Message:</strong><br>" . nl2br(htmlspecialchars($message)) . "</p>
    ";

    $mail->send();

    http_response_code(200);
    echo json_encode(["success" => true, "message" => 'Thank you for your message! We will get back to you soon.']);

} catch (Exception $e) {
    // Data was saved, but email failed.
    error_log("Contact Form Mailer Error: " . $mail->ErrorInfo);
    http_response_code(200); // Still a success for the user
    echo json_encode(["success" => true, "message" => 'Your message was saved, but the notification email failed to send.']);
}

$conn->close();
