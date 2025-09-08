<?php
// public/api/demo_submission.php

// --- SETUP AND CONFIGURATION ---

// Enable error reporting for development (should be turned off in production)
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Set required headers for API access
// SECURITY: Replace 'https://your-frontend-domain.com' with your actual website URL
header("Access-Control-Allow-Origin: https://inymartacademy.com");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

// Ensure the request method is POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405); // Method Not Allowed
    echo json_encode(["status" => "error", "message" => "Invalid request method."]);
    exit;
}

// Include the database connection and Composer's autoloader for PHPMailer
$conn = require_once __DIR__ . "/db.php";
require_once __DIR__ . "/vendor/autoload.php";

// SECURITY: Load environment variables from a .env file (if it exists)
// You might need to run `composer require vlucas/phpdotenv`
if (file_exists(__DIR__ . '/.env')) {
    $dotenv = Dotenv\Dotenv::createImmutable(__DIR__);
    $dotenv->load();
}

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// --- READ AND VALIDATE INCOMING DATA ---

$data = json_decode(file_get_contents("php://input"), true);

if (json_last_error() !== JSON_ERROR_NONE) {
    http_response_code(400); // Bad Request
    // FIX: Changed "success": false to "status": "error" to match frontend
    echo json_encode(["status" => "error", "message" => "Invalid JSON data received."]);
    exit;
}

// Sanitize and validate all inputs
$reason     = isset($data['reason']) ? htmlspecialchars(trim($data['reason'])) : '';
$fullName   = isset($data['fullName']) ? htmlspecialchars(trim($data['fullName'])) : '';
$location   = isset($data['location']) ? htmlspecialchars(trim($data['location'])) : '';
$mobileNo   = isset($data['mobileNo']) ? htmlspecialchars(trim($data['mobileNo'])) : '';
$email      = isset($data['email']) ? filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL) : '';
$occupation = isset($data['occupation']) ? htmlspecialchars(trim($data['occupation'])) : '';
$message    = isset($data['message']) ? htmlspecialchars(trim($data['message'])) : '';

// Validate required fields and email format
if (empty($fullName) || empty($mobileNo) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    // FIX: Changed "success": false to "status": "error"
    echo json_encode(["status" => "error", "message" => "Full Name, Mobile, and a valid Email are required."]);
    exit;
}

// --- SAVE TO DATABASE ---
try {
    $stmt = $conn->prepare("
        INSERT INTO demo_submissions (reason, full_name, location, mobile_no, email, occupation, message)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    ");
    $stmt->bind_param("sssssss", $reason, $fullName, $location, $mobileNo, $email, $occupation, $message);
    $stmt->execute();
    $stmt->close();
} catch (Exception $e) {
    http_response_code(500);
    error_log("Demo Form DB Error: " . $e->getMessage()); // Log error for debugging
    // FIX: Changed "success": false to "status": "error"
    echo json_encode(["status" => "error", "message" => "An error occurred while saving your details."]);
    exit;
}

// --- SEND EMAIL NOTIFICATION ---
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
    $mail->setFrom('inymart@gmail.com', 'Inymart Demo Form');
    $mail->addAddress('digitalmarketing@inymart.in');
    $mail->addAddress('hr@jobbycart.com');
    $mail->addAddress('inymart@gmail.com');
    $mail->addReplyTo($email, $fullName);


    // Content
    $mail->isHTML(true);
    $mail->Subject = 'New Demo Request: ' . $fullName;
    $mail->Body    = "
        <h3>New Demo Booking Submission</h3>
        <p><strong>Reason:</strong> {$reason}</p>
        <p><strong>Name:</strong> {$fullName}</p>
        <p><strong>Location:</strong> {$location}</p>
        <p><strong>Mobile:</strong> {$mobileNo}</p>
        <p><strong>Email:</strong> {$email}</p>
        <p><strong>Occupation:</strong> {$occupation}</p>
        <p><strong>Message:</strong><br>" . nl2br($message) . "</p>
    ";

    $mail->send();
    http_response_code(200);
    // FIX: Changed "success": true to "status": "success"
    echo json_encode(["status" => "success", "message" => 'Thank you! Your demo request has been submitted.']);

} catch (Exception $e) {
    // Data was saved, but email failed. This is still a success for the user.
    error_log("Demo Form Mailer Error: " . $mail->ErrorInfo);
    http_response_code(200);
    // FIX: Changed "success": true to "status": "success"
    echo json_encode(["status" => "success", "message" => 'Your request was saved, but the notification email could not be sent.']);
}

$conn->close();
