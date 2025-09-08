<?php
// public/api/sunrise_submission.php

// Error reporting for development
ini_set('display_errors', 1);
error_reporting(E_ALL);

// Set required headers for API access
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

// --- FIX: Require the DB connection and get the $conn object ---
$conn = require_once __DIR__ . "/db.php";
require_once __DIR__ . "/vendor/autoload.php"; // For PHPMailer

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Get the posted data
$data = json_decode(file_get_contents("php://input"), true);

// Check if data is valid
if (json_last_error() !== JSON_ERROR_NONE) {
    http_response_code(400); // Bad Request
    echo json_encode(["status" => "error", "message" => "Invalid JSON."]);
    exit;
}

// --- SECURITY: Sanitize and validate all inputs ---
$name     = isset($data['name']) ? trim($data['name']) : '';
$location = isset($data['location']) ? trim($data['location']) : '';
$mobile   = isset($data['mobile']) ? trim($data['mobile']) : '';
$email    = isset($data['email']) ? filter_var(trim($data['email']), FILTER_SANITIZE_EMAIL) : '';

// Check for required fields
if (empty($name) || empty($mobile) || empty($email)) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Required fields are missing."]);
    exit;
}

// Validate email format
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Invalid email format."]);
    exit;
}

// --- SECURITY: Use Prepared Statements to prevent SQL injection ---
try {
    // Prepare the SQL statement
    $stmt = $conn->prepare("
        INSERT INTO sunrise_submissions (name, location, mobile, email)
        VALUES (?, ?, ?, ?)
    ");

    // Bind parameters (s = string)
    $stmt->bind_param("ssss", $name, $location, $mobile, $email);

    // Execute the statement
    $stmt->execute();

    // Close statement
    $stmt->close();

} catch (Exception $e) {
    http_response_code(500); // Internal Server Error
    error_log("Database Error: " . $e->getMessage()); // Log error for admin
    echo json_encode(["status" => "error", "message" => "An error occurred while saving your data."]);
    exit;
}

// --- Send Email Notification ---
try {
    $mail = new PHPMailer(true);

    // SMTP Settings
    $mail->isSMTP();
    $mail->Host       = "smtp.gmail.com";
    $mail->SMTPAuth   = true;
    $mail->Username   = 'inymart@gmail.com';
    $mail->Password   = 'pylg qqpq drem zhej'; // Use an App Password for Gmail
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;

    // From & To
    $mail->setFrom("inymart@gmail.com", "Website Demo Form");
    $mail->addAddress("digitalmarketing@inymart.in");
    $mail->addAddress("inymart@gmail.com");
     $mail->addAddress('hr@jobbycart.com');
    $mail->addReplyTo($email, $name);

    // Email Content (use htmlspecialchars for security)
    $mail->isHTML(true);
    $mail->Subject = "New Demo Request - " . htmlspecialchars($name);
    $mail->Body    = "
        <h3>New Demo Request</h3>
        <p><b>Name:</b> " . htmlspecialchars($name) . "</p>
        <p><b>Location:</b> " . htmlspecialchars($location) . "</p>
        <p><b>Mobile:</b> " . htmlspecialchars($mobile) . "</p>
        <p><b>Email:</b> " . htmlspecialchars($email) . "</p>
    ";

    $mail->send();

    http_response_code(200); // OK
    echo json_encode(["status" => "success", "message" => "Submission successful!"]);

} catch (Exception $e) {
    // The data was saved to DB, but email failed.
    // Log the error, but still inform the user of success.
    error_log("Mailer Error: " . $mail->ErrorInfo);
    http_response_code(200); // Still send a success response to the user.
    echo json_encode(["status" => "success", "message" => "Submission successful! (Email notification failed)"]);
}

// Close the database connection
$conn->close();