<?php
error_reporting(E_ALL);
ini_set('display_errors', 0); // Disable display errors for production
ini_set('log_errors', 1);
ini_set('error_log', 'error.log');
ini_set('max_execution_time', 60);
ini_set('memory_limit', '256M');

// Headers for CORS and JSON response
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

include('db.php');
require('fpdf/fpdf.php');
require 'vendor/autoload.php'; // For PHPMailer

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method Not Allowed']);
    exit();
}

// Validate and sanitize form data
$requiredFields = [
    'course', 'batch', 'duration', 'name', 'fname', 'gender', 'occupation',
    'dob', 'age', 'bgroup', 'quali', 'specify', 'ucs', 'email', 'phone',
    'address', 'district', 'pincode', 'code', 'state', 'studentid', 'aadharno'
];
$errors = [];
foreach ($requiredFields as $field) {
    if (!isset($_POST[$field]) || empty(trim($_POST[$field]))) {
        $errors[] = "Missing or empty field: $field";
    }
}

if (!filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Invalid email address';
}

// Validate Aadhar number (12 digits)
if (!preg_match('/^\d{12}$/', $_POST['aadharno'] ?? '')) {
    $errors[] = 'Invalid Aadhar number (must be 12 digits)';
}

// Validate phone number (10 digits, basic check)
if (!preg_match('/^\d{10}$/', $_POST['phone'] ?? '')) {
    $errors[] = 'Invalid phone number (must be 10 digits)';
}

// Validate pincode (6 digits)
if (!preg_match('/^\d{6}$/', $_POST['pincode'] ?? '')) {
    $errors[] = 'Invalid pincode (must be 6 digits)';
}

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => implode(', ', $errors)]);
    exit();
}

// Sanitize inputs
$course = $conn->real_escape_string(trim($_POST['course']));
$batch = $conn->real_escape_string(trim($_POST['batch']));
$duration = $conn->real_escape_string(trim($_POST['duration']));
$name = $conn->real_escape_string(trim($_POST['name']));
$fname = $conn->real_escape_string(trim($_POST['fname']));
$gender = $conn->real_escape_string(trim($_POST['gender']));
$occupation = $conn->real_escape_string(trim($_POST['occupation']));
$dob = $conn->real_escape_string(trim($_POST['dob']));
$age = $conn->real_escape_string(trim($_POST['age']));
$bgroup = $conn->real_escape_string(trim($_POST['bgroup']));
$quali = $conn->real_escape_string(trim($_POST['quali']));
$specify = $conn->real_escape_string(trim($_POST['specify']));
$ucs = $conn->real_escape_string(trim($_POST['ucs']));
$email = $conn->real_escape_string(trim($_POST['email']));
$phone = $conn->real_escape_string(trim($_POST['phone']));
$address = $conn->real_escape_string(trim($_POST['address']));
$district = $conn->real_escape_string(trim($_POST['district']));
$pincode = $conn->real_escape_string(trim($_POST['pincode']));
$code = $conn->real_escape_string(trim($_POST['code']));
$state = $conn->real_escape_string(trim($_POST['state']));
$studentid = $conn->real_escape_string(trim($_POST['studentid']));
$aadharno = $conn->real_escape_string(trim($_POST['aadharno']));

// Check uploads directory
$uploadDir = 'Uploads/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}
if (!is_writable($uploadDir)) {
    error_log("Uploads directory is not writable: $uploadDir");
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Uploads directory is not writable']);
    exit();
}

// Enhanced file upload handling
function handleFileUpload($fileInputName, $allowedMimeTypes, $maxFileSize, $uploadDir) {
    if (!isset($_FILES[$fileInputName]) || $_FILES[$fileInputName]['error'] !== UPLOAD_ERR_OK) {
        $errorCode = $_FILES[$fileInputName]['error'] ?? UPLOAD_ERR_NO_FILE;
        error_log("Upload error for $fileInputName: Code $errorCode");
        return ['error' => 'Error uploading file'];
    }

    $fileName = $_FILES[$fileInputName]['name'];
    $fileSize = $_FILES[$fileInputName]['size'];
    $fileTmp = $_FILES[$fileInputName]['tmp_name'];
    $fileExt = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
    $mimeType = mime_content_type($fileTmp);

    // Validate MIME type
    if (!in_array($mimeType, $allowedMimeTypes)) {
        error_log("Invalid MIME type for $fileInputName: $mimeType");
        return ['error' => 'Invalid file type'];
    }

    // Validate file size
    if ($fileSize > $maxFileSize) {
        error_log("File size too large for $fileInputName: $fileSize bytes");
        return ['error' => 'File size too large (max 5MB)'];
    }

    // Generate unique file name
    $newFileName = uniqid('', true) . '.' . $fileExt;
    $fileDestination = $uploadDir . $newFileName;

    if (move_uploaded_file($fileTmp, $fileDestination)) {
        return ['path' => $fileDestination, 'filename' => $fileName];
    } else {
        error_log("Failed to move uploaded file: $fileInputName to $fileDestination");
        return ['error' => 'Failed to upload file'];
    }
}

// Define allowed MIME types
$imageMimeTypes = ['image/jpeg', 'image/png', 'image/gif'];
$aadhaarMimeTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
$maxFileSize = 5 * 1024 * 1024; // 5MB

// Handle file uploads
$profileImageResult = handleFileUpload('profile_image', $imageMimeTypes, $maxFileSize, $uploadDir);
if (isset($profileImageResult['error'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => $profileImageResult['error']]);
    exit();
}
$profileImagePath = $profileImageResult['path'];

$signatureImageResult = handleFileUpload('sign', $imageMimeTypes, $maxFileSize, $uploadDir);
if (isset($signatureImageResult['error'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => $signatureImageResult['error']]);
    exit();
}
$signatureImagePath = $signatureImageResult['path'];

$aadhaarCardResult = handleFileUpload('aadhaar_card', $aadhaarMimeTypes, $maxFileSize, $uploadDir);
if (isset($aadhaarCardResult['error'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => $aadhaarCardResult['error']]);
    exit();
}
$aadhaarCardPath = $aadhaarCardResult['path'];
$aadhaarCardFileName = $aadhaarCardResult['filename'];

// Insert into database using prepared statement
$stmt = $conn->prepare("INSERT INTO stud_form (studentid, course, batch, duration, name, fname, gender, occupation, date, age, blood, qualification, specify, ucs, mail, number, address, dis, country, state, pincode, image, sign, aadhar, aadharno) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
if (!$stmt) {
    error_log("Prepare failed: " . $conn->error);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database error']);
    exit();
}

$stmt->bind_param(
    'sssssssssssssssssssssssss',
    $studentid, $course, $batch, $duration, $name, $fname, $gender, $occupation,
    $dob, $age, $bgroup, $quali, $specify, $ucs, $email, $phone, $address,
    $district, $code, $state, $pincode, $profileImagePath, $signatureImagePath,
    $aadhaarCardPath, $aadharno
);

if (!$stmt->execute()) {
    error_log("SQL Error: " . $stmt->error);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Error inserting data into the database']);
    exit();
}
$stmt->close();

// Generate main PDF
$pdf = new FPDF();
$pdf->AddPage();
$pdf->SetFont('Times', 'B', 25);
$pdf->SetFillColor(253, 158, 74);
$pdf->SetTextColor(255, 255, 255);
$pdf->SetX(0);
$pdf->Cell(90, 18, '   Application Form    ', 1, 0, 'R', true);

$pdf->SetFont('Times', 'B', 14);
$pdf->SetFillColor(253, 158, 74);
$pdf->SetTextColor(255, 255, 255);
$pdf->Image('fpdf/inymart-logo.jpg', 150, 0, 55, 39, 'JPEG', 'https://www.inymartacademy.com/');
$pdf->Ln();
$pdf->Ln();
$pdf->SetTextColor(255, 255, 255);
$pdf->Cell(190, 15, 'P E R S O N A L   D E T A I L S', 1, 1, 'C', true);
$pdf->SetFont('Times', 'B', 15);
$pdf->SetTextColor(0, 0, 0);
$pdf->Cell(95, 40, '    Profile Image', 0, 'L');
if (file_exists($profileImagePath) && getimagesize($profileImagePath)) {
    $pdf->Image($profileImagePath, 103, 63, 35, 35);
} else {
    error_log("Invalid or missing profile image: $profileImagePath");
}

$alterdate = date("d-m-Y", strtotime($dob));
$personalDetails = [
    '    Enroll Number' => $studentid,
    '    Name' => $name,
    '    Father\'s Name' => $fname,
    '    Email' => $email,
    '    Mobile Number' => $phone,
    '    Date of Birth' => $alterdate,
    '    Gender' => $gender,
    '    Address' => $address,
    '    District' => $district,
    '    Pincode' => $pincode,
    '    State' => $state,
    '    Country' => $code,
    '    Aadhar No' => $aadharno
];
foreach ($personalDetails as $key => $value) {
    $pdf->SetFont('Times', 'B', 15);
    $pdf->SetTextColor(0, 0, 0);
    $pdf->Cell(95, 10, $key, 0, 0, 'L');
    $pdf->SetFont('Times', '', 15);
    $pdf->SetTextColor(60, 58, 58);
    if ($key === '    Address') {
        $pdf->SetFont('Times', 'B', 15);
        $pdf->SetFillColor(255, 255, 255);
        $pdf->SetTextColor(60, 58, 58);
        $pdf->MultiCell(95, 10, $value, 'B', 0, 'L', true);
    } else {
        $pdf->Cell(95, 10, $value, 'B', 1, 'L');
    }
    $pdf->Ln(5);
}

$pdf->SetFont('Times', 'B', 14);
$pdf->SetFillColor(253, 158, 74);
$pdf->SetTextColor(255, 255, 255);
$pdf->Cell(190, 15, 'C O U R S E    D E T A I L S', 1, 1, 'C', true);
$pdf->SetFont('Times', '', 12);
$otherDetails = [
    '    Course' => $course,
    '    Batch' => $batch,
    '    Duration' => $duration,
    '    Qualification' => $quali
];
foreach ($otherDetails as $key => $value) {
    $pdf->SetFont('Times', 'B', 15);
    $pdf->SetTextColor(0, 0, 0);
    $pdf->Cell(95, 10, $key, 0, 0, 'L');
    $pdf->SetFont('Times', 'B', 15);
    $pdf->SetTextColor(60, 58, 58);
    $pdf->Cell(95, 10, $value, 'B', 0, 'L');
    $pdf->Cell(96, 15, '', 0, 0, 'L');
    $pdf->Ln();
}
$pdf->Ln();

$pdf->SetFont('Times', 'B', 14);
$pdf->SetFillColor(253, 158, 74);
$pdf->SetTextColor(255, 255, 255);
$pdf->Cell(190, 15, 'T E R M S    A N D    C O N D I T I O N S', 1, 1, 'C', true);
$pdf->SetFont('Times', '', 10);
$terms = [
    "The class must be taken in the chosen language: English & Tamil.",
    "Do not take more than 10 days leave. In case of leave, inform previously to your class in-charge or front office.",
    "You should attend all the student meetings & provide feedback about the classes & needs.",
    "Once you pay a registration fee (or) course fee, it is non-refundable under any circumstances.",
    "The fee due amount should be paid by the given date. If not possible, a penalty must be paid as per our norms.",
    "Attend and participate 100% in all activities conducted by the institution."
];
foreach ($terms as $index => $term) {
    $pdf->SetTextColor(0, 0, 0);
    $pdf->Cell(10, 10, ($index + 1) . ".", 1, 0, 'C');
    $pdf->Cell(180, 10, $term, 1);
    $pdf->Ln();
}

$pdf->Ln();
$pdf->SetFont('Times', 'B', 14);
$pdf->Cell(190, 10, 'Signature', 0, 1, 'R');
$pdf->Cell(190, 30, '', 0, 1, 'R');
if (file_exists($signatureImagePath) && getimagesize($signatureImagePath)) {
    $pdf->Image($signatureImagePath, $pdf->GetX() + 150, $pdf->GetY() - 29, 40, 15);
} else {
    error_log("Invalid or missing signature image: $signatureImagePath");
}

$pdf->SetFont('Times', '', 12);
$pdf->SetY(260);
$pdf->SetTextColor(255, 255, 255);
$pdf->Cell(190, 15, '       OFFICE-ADDRESS :  17, C3, 3rd Floor, Ayodhya Complex, Thennur, Trichy, Tamil Nadu - 620017', 1, 1, '', true);

$pdfFilePath = $uploadDir . uniqid('', true) . '.pdf';
$pdf->Output('F', $pdfFilePath);

// Handle Aadhar card (no PDF generation for PDFs, store as is)
$aadhaarPdfFilePath = null;
if (pathinfo($aadhaarCardPath, PATHINFO_EXTENSION) !== 'pdf') {
    // Generate Aadhaar card PDF for images
    $aadhaarPdf = new FPDF();
    $aadhaarPdf->AddPage();
    if (file_exists($aadhaarCardPath) && getimagesize($aadhaarCardPath)) {
        $aadhaarPdf->Image($aadhaarCardPath, $aadhaarPdf->GetX() + 5, $aadhaarPdf->GetY() + 5, 180, 90);
    } else {
        error_log("Invalid or missing Aadhaar card image: $aadhaarCardPath");
    }
    $aadhaarPdfFilePath = $uploadDir . uniqid('', true) . '_aadhaar.pdf';
    $aadhaarPdf->Output('F', $aadhaarPdfFilePath);
} else {
    $aadhaarPdfFilePath = $aadhaarCardPath; // Use the uploaded PDF directly
}

// Send emails using PHPMailer
function sendEmailWithAttachment($to, $subject, $message, $from, $filePath, $fileName, $additionalFilePath = null, $additionalFileName = null) {
    $mail = new PHPMailer(true);
    try {
        $mail->isSMTP();
        $mail->Host = 'smtp.gmail.com';
        $mail->SMTPAuth = true;
         $mail->Username = 'Inymart Academy';
        $mail->Password = 'pylg qqpq drem zhej
';
        $mail->SMTPSecure = 'tls';
        $mail->Port = 587;

        $mail->setFrom($from, 'Inymart Academy');
        $mail->addAddress($to);
        $mail->isHTML(true);
        $mail->Subject = $subject;
        $mail->Body = $message;
        $mail->addAttachment($filePath, $fileName);
        if ($additionalFilePath && file_exists($additionalFilePath)) {
            $mail->addAttachment($additionalFilePath, $additionalFileName);
        }

        $mail->send();
        return true;
    } catch (Exception $e) {
        error_log("Email sending failed to $to: {$mail->ErrorInfo}");
        return false;
    }
}

$academyEmail = 'inymart@gmail.com';
$academySubject = 'Inymart Academy Student Application Form Details';
$academyMessage = '<html><head><title>Enquiry Details</title></head><body><p>Find the attached PDFs for the student application details and Aadhaar card.</p></body></html>';

$mailSuccess = sendEmailWithAttachment(
    $academyEmail,
    $academySubject,
    $academyMessage,
    $email,
    $pdfFilePath,
    'application_form.pdf',
    $aadhaarPdfFilePath,
    'aadhaar_card.pdf'
);

$studentSubject = 'Your Application Form for Inymart Academy';
$studentMessage = "<html><head><title>Your Application Form</title></head><body><p>Dear $name,</p><p>Thank you for your application to Inymart Academy. Find the attached PDFs for your application details and Aadhaar card.</p></body></html>";

$studentMailSuccess = sendEmailWithAttachment(
    $email,
    $studentSubject,
    $studentMessage,
    $academyEmail,
    $pdfFilePath,
    'application_form.pdf',
    $aadhaarPdfFilePath,
    'aadhaar_card.pdf'
);

if ($mailSuccess && $studentMailSuccess) {
    http_response_code(200);
    echo json_encode(['success' => true, 'message' => 'Registration submitted successfully']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to send emails']);
}
?>