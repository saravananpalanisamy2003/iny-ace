<?php
// public/api/sunrise_submission.php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");

require_once __DIR__ . "/db.php";          // DB connection
require_once __DIR__ . "/vendor/autoload.php"; // PHPMailer

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["status" => "error", "message" => "Invalid request"]);
    exit;
}

// Sanitize inputs
$name       = isset($data['name']) ? trim($data['name']) : '';
$location   = isset($data['location']) ? trim($data['location']) : '';
$mobile     = isset($data['mobile']) ? trim($data['mobile']) : '';
$email      = isset($data['email']) ? trim($data['email']) : '';


if (empty($name) || empty($mobile) || empty($email)) {
    echo json_encode(["status" => "error", "message" => "Required fields missing"]);
    exit;
}

// Save to DB
try {
    $stmt = $pdo->prepare("
        INSERT INTO sunrise_submissions (name, location, mobile, email)
        VALUES (:name, :location, :mobile, :email)
    ");
    $stmt->execute([
        ':name'       => $name,
        ':location'   => $location,
        ':mobile'     => $mobile,
        ':email'      => $email
    ]);
} catch (Exception $e) {
    echo json_encode(["status" => "error", "message" => "Database error: " . $e->getMessage()]);
    exit;
}

// Send Email Notification
try {
    $mail = new PHPMailer(true);

    // SMTP Settings
    $mail->isSMTP();
    $mail->Host       = "smtp.gmail.com"; 
    $mail->SMTPAuth   = true;
    $mail->Username = 'Inymart Academy';
        $mail->Password = 'pylg qqpq drem zhej
';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;

    // From & To
    $mail->setFrom("digitalmarketing@inymart.in", "Sunrise Demo Form");
    $mail->addAddress("inymart@gmail.com"); // Admin inbox
    $mail->addReplyTo($email, $name);          // Student email

    // Email Content
    $mail->isHTML(true);
    $mail->Subject = "New Sunrise Demo Submission - " . $name;
    $mail->Body    = "
        <h3>New Sunrise Offer Submission</h3>
        <p><b>Name:</b> {$name}</p>
        <p><b>Location:</b> {$location}</p>
        <p><b>Mobile:</b> {$mobile}</p>
        <p><b>Email:</b> {$email}</p>
        
    ";

    $mail->send();

    echo json_encode(["status" => "success", "message" => "Submission saved & email sent"]);
} catch (Exception $e) {
    echo json_encode(["status" => "error", "message" => "Mailer error: " . $mail->ErrorInfo]);
}
