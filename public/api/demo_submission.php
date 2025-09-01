<?php
// public/api/demo_submission.php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST");

require_once __DIR__ . "/db.php"; // DB connection
require_once __DIR__ . "/vendor/autoload.php"; // PHPMailer autoload

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["status" => "error", "message" => "Invalid request"]);
    exit;
}

// Sanitize inputs
$reason     = isset($data['reason']) ? trim($data['reason']) : '';
$fullName   = isset($data['fullName']) ? trim($data['fullName']) : '';
$location   = isset($data['location']) ? trim($data['location']) : '';
$mobileNo   = isset($data['mobileNo']) ? trim($data['mobileNo']) : '';
$email      = isset($data['email']) ? trim($data['email']) : '';
$occupation = isset($data['occupation']) ? trim($data['occupation']) : '';
$message    = isset($data['message']) ? trim($data['message']) : '';

if (empty($fullName) || empty($mobileNo) || empty($email)) {
    echo json_encode(["status" => "error", "message" => "Required fields are missing"]);
    exit;
}

// Save to DB
try {
    $stmt = $pdo->prepare("
        INSERT INTO demo_submissions (reason, full_name, location, mobile_no, email, occupation, message)
        VALUES (:reason, :fullName, :location, :mobileNo, :email, :occupation, :message)
    ");
    $stmt->execute([
        ':reason'     => $reason,
        ':fullName'   => $fullName,
        ':location'   => $location,
        ':mobileNo'   => $mobileNo,
        ':email'      => $email,
        ':occupation' => $occupation,
        ':message'    => $message
    ]);
} catch (Exception $e) {
    echo json_encode(["status" => "error", "message" => "Database error: " . $e->getMessage()]);
    exit;
}

// Send Email with PHPMailer
try {
    $mail = new PHPMailer(true);

    // SMTP Settings (use your Gmail/SMTP settings here)
    $mail->isSMTP();
    $mail->Host       = "smtp.gmail.com"; 
    $mail->SMTPAuth   = true;
     $mail->Username = 'Inymart Academy';
        $mail->Password = 'pylg qqpq drem zhej
';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;

    // Sender & Recipient
    $mail->setFrom("digitalmarketing@inymart.in", "Demo Submissions");
    $mail->addAddress("inymart@gmail.com"); // receive submissions
      $mail->addReplyTo($email, $fullname);          // Student email

    // Email Content
    $mail->isHTML(true);
    $mail->Subject = "New Demo Submission from " . $fullName;
    $mail->Body    = "
        <h3>New Demo Booking</h3>
        <p><b>Reason:</b> {$reason}</p>
        <p><b>Name:</b> {$fullName}</p>
        <p><b>Location:</b> {$location}</p>
        <p><b>Mobile:</b> {$mobileNo}</p>
        <p><b>Email:</b> {$email}</p>
        <p><b>Occupation:</b> {$occupation}</p>
        <p><b>Message:</b><br>{$message}</p>
    ";

    $mail->send();

    echo json_encode(["status" => "success", "message" => "Submission saved & email sent"]);
} catch (Exception $e) {
    echo json_encode(["status" => "error", "message" => "Mail error: " . $mail->ErrorInfo]);
}
