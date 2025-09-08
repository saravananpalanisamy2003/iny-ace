<?php
// =================================================================
//                      ERROR REPORTING SETUP
// =================================================================
error_reporting(E_ALL);
ini_set('display_errors', 0); // Do NOT display errors to the user
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/error.log'); // Absolute path for reliability
ini_set('max_execution_time', 60);
ini_set('memory_limit', '256M');

// =================================================================
//                          HEADERS
// =================================================================
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *'); // Replace with your frontend domain
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

// =================================================================
//                       DEPENDENCIES
// =================================================================
include('db.php'); // Database connection file
require('fpdf/fpdf.php');
require 'vendor/autoload.php'; // PHPMailer

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// =================================================================
//                   REQUEST METHOD VALIDATION
// =================================================================
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Only POST requests are allowed.']);
    exit();
}

// =================================================================
//                FORM DATA VALIDATION & SANITIZATION
// =================================================================
$requiredFields = [
    'course', 'batch', 'duration', 'name', 'fname', 'gender', 'occupation',
    'dob', 'age', 'bgroup', 'quali', 'ucs', 'email', 'phone',
    'address', 'district', 'pincode', 'code', 'state', 'aadharno'
];
$errors = [];
foreach ($requiredFields as $field) {
    if (!isset($_POST[$field]) || empty(trim($_POST[$field]))) {
        $errors[] = "Field '$field' is required.";
    }
}

// Validate optional 'specify' field only if qualification is 'Other'
if (isset($_POST['quali']) && $_POST['quali'] === 'Other' && (!isset($_POST['specify']) || empty(trim($_POST['specify'])))) {
    $errors[] = "Please specify your qualification.";
}

// Validate file uploads
if (!isset($_FILES['profile_image']) || $_FILES['profile_image']['error'] === UPLOAD_ERR_NO_FILE) {
    $errors[] = "Profile image is required.";
}
if (!isset($_FILES['sign']) || $_FILES['sign']['error'] === UPLOAD_ERR_NO_FILE) {
    $errors[] = "Signature image is required.";
}
if (!isset($_FILES['aadhaar_card']) || $_FILES['aadhaar_card']['error'] === UPLOAD_ERR_NO_FILE) {
    $errors[] = "Aadhaar card is required.";
}

// Specific field format validation
if (!filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Invalid email address.';
}
if (!preg_match('/^\d{12}$/', $_POST['aadharno'] ?? '')) {
    $errors[] = 'Aadhar number must be 12 digits.';
}
if (!preg_match('/^\d{10}$/', $_POST['phone'] ?? '')) {
    $errors[] = 'Phone number must be 10 digits.';
}
if (!preg_match('/^\d{6}$/', $_POST['pincode'] ?? '')) {
    $errors[] = 'Pincode must be 6 digits.';
}

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
    exit();
}

// Sanitize inputs
$sanitizedData = [];
foreach ($_POST as $key => $value) {
    $sanitizedData[$key] = $conn->real_escape_string(trim($value));
}
extract($sanitizedData);

// =================================================================
//               STUDENT ID GENERATION (INYM-YYYYMM-XXXX)
// =================================================================
function generateStudentId($conn) {
    $prefix = "INYM-";
    $datePart = date("Ym"); // Format: YYYYMM (e.g., 202509)
    $idPrefixForQuery = $prefix . $datePart . "-";

    // Query to get the latest student ID with the current prefix
    $query = "SELECT studentid FROM stud_form WHERE studentid LIKE ? ORDER BY studentid DESC LIMIT 1";
    $stmt = $conn->prepare($query);
    if (!$stmt) {
        error_log("Prepare failed for student ID generation: " . $conn->error);
        return null;
    }

    $likePattern = $idPrefixForQuery . '%';
    $stmt->bind_param('s', $likePattern);
    $stmt->execute();
    $result = $stmt->get_result();
    $lastId = $result->fetch_assoc();
    $stmt->close();

    // Extract sequence number from the last ID or start at 1
    $sequence = 1;
    if ($lastId && !empty($lastId['studentid'])) {
        // Extract the numeric part after the last hyphen
        $parts = explode('-', $lastId['studentid']);
        if (count($parts) === 3 && is_numeric($parts[2])) {
            $lastSequence = (int) $parts[2];
            $sequence = $lastSequence + 1;
        }
    }

    // Generate the new student ID with zero-padded sequence
    return $idPrefixForQuery . str_pad($sequence, 4, '0', STR_PAD_LEFT);
}
$studentid = generateStudentId($conn);
if (!$studentid) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to generate unique Student ID.']);
    exit();
}

// =================================================================
//                      FILE UPLOAD HANDLING
// =================================================================
$uploadDir = __DIR__ . '/Uploads/';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}
if (!is_writable($uploadDir)) {
    error_log("Uploads directory is not writable: $uploadDir");
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Server error: Cannot write to upload directory.']);
    exit();
}

function handleFileUpload($fileInputName, $allowedMimeTypes, $maxFileSize, $uploadDir) {
    if (!isset($_FILES[$fileInputName]) || $_FILES[$fileInputName]['error'] !== UPLOAD_ERR_OK) {
        $errorCode = $_FILES[$fileInputName]['error'] ?? UPLOAD_ERR_NO_FILE;
        error_log("Upload error for '$fileInputName': Code $errorCode");
        return ['error' => "Failed to upload '$fileInputName'. Please try again."];
    }

    $fileTmp = $_FILES[$fileInputName]['tmp_name'];
    $fileSize = $_FILES[$fileInputName]['size'];
    $finfo = finfo_open(FILEINFO_MIME_TYPE);
    $mimeType = finfo_file($finfo, $fileTmp);
    finfo_close($finfo);

    if (!in_array($mimeType, $allowedMimeTypes)) {
        error_log("Invalid MIME type for '$fileInputName': $mimeType");
        return ['error' => "Invalid file type for '$fileInputName'. Allowed types: " . implode(', ', $allowedMimeTypes)];
    }

    if ($fileSize > $maxFileSize) {
        error_log("File size too large for '$fileInputName': $fileSize bytes");
        return ['error' => 'File size exceeds 5MB limit.'];
    }

    $fileExt = strtolower(pathinfo($_FILES[$fileInputName]['name'], PATHINFO_EXTENSION));
    $newFileName = uniqid('', true) . '.' . $fileExt;
    $fileDestination = $uploadDir . $newFileName;

    if (move_uploaded_file($fileTmp, $fileDestination)) {
        return ['path' => $fileDestination, 'filename' => $_FILES[$fileInputName]['name']];
    } else {
        error_log("Failed to move uploaded file: '$fileInputName' to '$fileDestination'");
        return ['error' => 'Server error: Failed to save uploaded file.'];
    }
}

$imageMimeTypes = ['image/jpeg', 'image/png', 'image/gif'];
$documentMimeTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
$maxFileSize = 5 * 1024 * 1024; // 5MB

$profileImageResult = handleFileUpload('profile_image', $imageMimeTypes, $maxFileSize, $uploadDir);
$signatureImageResult = handleFileUpload('sign', $imageMimeTypes, $maxFileSize, $uploadDir);
$aadhaarCardResult = handleFileUpload('aadhaar_card', $documentMimeTypes, $maxFileSize, $uploadDir);

if (isset($profileImageResult['error'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => $profileImageResult['error']]);
    exit();
}
if (isset($signatureImageResult['error'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => $signatureImageResult['error']]);
    exit();
}
if (isset($aadhaarCardResult['error'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => $aadhaarCardResult['error']]);
    exit();
}

$profileImagePath = $profileImageResult['path'];
$signatureImagePath = $signatureImageResult['path'];
$aadhaarCardPath = $aadhaarCardResult['path'];
$aadhaarCardFileName = $aadhaarCardResult['filename'];

// =================================================================
//                      DATABASE INSERTION
// =================================================================
// MODIFIED: Removed the 'accept_terms' column to match your database structure
$query = "INSERT INTO stud_form (studentid, course, batch, duration, name, fname, gender, occupation, date, age, blood, qualification, specify, ucs, mail, number, address, dis, country, state, pincode, image, sign, aadhar, aadharno) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
$stmt = $conn->prepare($query);

if (!$stmt) {
    error_log("Database prepare failed: " . $conn->error);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database error occurred. Please try again later.']);
    exit();
}

// MODIFIED: Removed the type 'i' and the variable '$acceptTerms'
$stmt->bind_param(
    'sssssssssssssssssssssssss',
    $studentid, $course, $batch, $duration, $name, $fname, $gender, $occupation,
    $dob, $age, $bgroup, $quali, $specify, $ucs, $email, $phone, $address,
    $district, $code, $state, $pincode, $profileImagePath, $signatureImagePath,
    $aadhaarCardPath, $aadharno
);

if (!$stmt->execute()) {
    error_log("SQL Execution Error: " . $stmt->error);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to save application to database.']);
    exit();
}
$stmt->close();

// =================================================================
//                      MAIN PDF GENERATION
// =================================================================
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
$pdf->Cell(190, 15, 'P E R S O N A L  D E T A I L S', 1, 1, 'C', true);
$pdf->SetFont('Times', 'B', 15);
$pdf->SetTextColor(0, 0, 0);
$pdf->Cell(95, 40, '    Profile Image', 0, 'L');
if (file_exists($profileImagePath)) {
    $pdf->Image($profileImagePath, 103, 63, 35, 35);
} else {
    error_log("Profile image not found at: $profileImagePath");
}

$alterdate = date("d-m-Y", strtotime($dob));
$personalDetails = [
    '    Enroll Number' => $studentid, '    Name' => $name, '    Father\'s Name' => $fname,
    '    Email' => $email, '    Mobile Number' => $phone, '    Date of Birth' => $alterdate,
    '    Gender' => $gender, '    Address' => $address, '    District' => $district,
    '    Pincode' => $pincode, '    State' => $state, '    Country' => $code, '    Aadhar No' => $aadharno
];
foreach ($personalDetails as $key => $value) {
    $pdf->SetFont('Times', 'B', 15);
    $pdf->Cell(95, 10, $key, 0, 0, 'L');
    $pdf->SetFont('Times', '', 15);
    $pdf->SetTextColor(60, 58, 58);
    if ($key === '    Address') {
        $pdf->MultiCell(95, 10, $value, 'B', 'L');
    } else {
        $pdf->Cell(95, 10, $value, 'B', 1, 'L');
    }
    $pdf->Ln(5);
}

$pdf->SetFont('Times', 'B', 14);
$pdf->SetFillColor(253, 158, 74);
$pdf->SetTextColor(255, 255, 255);
$pdf->Cell(190, 15, 'C O U R S E  D E T A I L S', 1, 1, 'C', true);
$otherDetails = [
    '    Course' => $course, '    Batch' => $batch,
    '    Duration' => $duration, '    Qualification' => $quali
];
if ($quali === 'Other' && !empty($specify)) {
    $otherDetails['    Specified Qualification'] = $specify;
}
$otherDetails['    University/College'] = $ucs;
foreach ($otherDetails as $key => $value) {
    $pdf->SetFont('Times', 'B', 15);
    $pdf->SetTextColor(0, 0, 0);
    $pdf->Cell(95, 10, $key, 0, 0, 'L');
    $pdf->SetFont('Times', '', 15);
    $pdf->SetTextColor(60, 58, 58);
    $pdf->Cell(95, 10, $value, 'B', 1, 'L');
    $pdf->Ln(5);
}
$pdf->Ln();

$pdf->SetFont('Times', 'B', 14);
$pdf->SetFillColor(253, 158, 74);
$pdf->SetTextColor(255, 255, 255);
$pdf->Cell(190, 15, 'T E R M S  A N D  C O N D I T I O N S', 1, 1, 'C', true);
$pdf->SetFont('Times', '', 10);
$terms = [
    "The class must be taken in the chosen language: English & Tamil.",
    "Do not take more than 10 days leave. In case of leave, inform previously.",
    "You should attend all the student meetings & provide feedback about the classes.",
    "Once you pay a registration fee (or) course fee, it is non-refundable.",
    "The fee due amount should be paid by the given date. If not, a penalty may apply.",
    "Attend and participate 100% in all activities conducted by the institution."
];
foreach ($terms as $index => $term) {
    $pdf->SetTextColor(0, 0, 0);
    $pdf->Cell(10, 10, ($index + 1) . ".", 1, 0, 'C');
    $pdf->Cell(180, 10, $term, 1, 1);
}
$pdf->Ln();

$pdf->SetFont('Times', 'B', 14);
$pdf->Cell(190, 10, 'Signature', 0, 1, 'R');
if (file_exists($signatureImagePath)) {
    $pdf->Image($signatureImagePath, $pdf->GetX() + 150, $pdf->GetY(), 40, 15);
} else {
    error_log("Signature image not found at: $signatureImagePath");
}
$pdf->Ln(20);

$pdf->SetY(260);
$pdf->SetFillColor(253, 158, 74);
$pdf->SetTextColor(255, 255, 255);
$pdf->SetFont('Times', '', 12);
$pdf->Cell(190, 15, '      OFFICE-ADDRESS: 17, C3, 3rd Floor, Ayodhya Complex, Thennur, Trichy, Tamil Nadu - 620017', 0, 1, 'L', true);

$pdfFilePath = $uploadDir . 'Application_' . $studentid . '.pdf';
$pdf->Output('F', $pdfFilePath);

// =================================================================
//                      AADHAAR PDF HANDLING
// =================================================================
$aadhaarPdfFilePath = null;
if (pathinfo($aadhaarCardPath, PATHINFO_EXTENSION) !== 'pdf') {
    $aadhaarPdf = new FPDF();
    $aadhaarPdf->AddPage();
    if (file_exists($aadhaarCardPath)) {
        $aadhaarPdf->Image($aadhaarCardPath, 10, 10, 190);
    } else {
        error_log("Aadhaar card image not found at: $aadhaarCardPath");
    }
    $aadhaarPdfFilePath = $uploadDir . 'Aadhaar_' . $studentid . '.pdf';
    $aadhaarPdf->Output('F', $aadhaarPdfFilePath);
} else {
    $aadhaarPdfFilePath = $aadhaarCardPath;
}

// =================================================================
//                      EMAIL NOTIFICATIONS
// =================================================================
function sendEmailWithAttachment($to, $subject, $message, $filePath, $fileName, $additionalFilePath, $additionalFileName) {
    $mail = new PHPMailer(true);
    try {
        $mail->isSMTP();
        $mail->Host       = 'smtp.gmail.com';
        $mail->SMTPAuth   = true;
        $mail->Username   = 'inymart@gmail.com'; // Must match setFrom
        $mail->Password   = 'pylg qqpq drem zhej'; // Your App Password
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;

        // Recipients
        $mail->setFrom('inymart@gmail.com', 'Inymart Student Application Form'); // Must match Username
        $mail->addAddress('inymart@gmail.com');
         $mail->addAddress('digitalmarketing@inymart.in');
          $mail->addAddress('hr@jobbycart.com');
        $mail->addAddress($to);

        $mail->isHTML(true);
        $mail->Subject = $subject;
        $mail->Body = $message;
        $mail->AltBody = strip_tags($message);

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

$studentSubject = "Your Application to Inymart Academy (ID: $studentid)";
$studentMessage = "
<html><body>
<h2>Dear $name,</h2>
<p>Thank you for submitting your application to Inymart Academy. Your application has been successfully received.</p>
<p><strong>Student ID:</strong> $studentid</p>
<p>Please keep this ID for future reference. Attached are your application form and Aadhaar document.</p>
<p>Our team will review your application and contact you soon.</p>
<p>Best regards,<br>Inymart Academy Team</p>
</body></html>";

$mailSuccess = sendEmailWithAttachment(
    $email,
    $studentSubject,
    $studentMessage,
    $pdfFilePath,
    'application_form.pdf',
    $aadhaarPdfFilePath,
    'aadhaar_card.pdf'
);

// Clean up generated files (optional, enable if files are not needed on server)
unlink($pdfFilePath);
if ($aadhaarPdfFilePath !== $aadhaarCardPath && file_exists($aadhaarPdfFilePath)) {
    unlink($aadhaarPdfFilePath);
}

if ($mailSuccess) {
    http_response_code(200);
    echo json_encode(['success' => true, 'message' => 'Registration submitted successfully! Check your email for confirmation.']);
} else {
    http_response_code(200);
    echo json_encode(['success' => true, 'message' => 'Registration successful, but email confirmation failed. Please contact support.']);
}
?>
