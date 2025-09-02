<?php
// /public/api/db.php

// --- Using your provided database credentials ---
$servername = "localhost";
$username = "u508480125_inymartacademy";
$password = "Inymartacademy@123";
$dbname = "u508480125_inymartacademy";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    // Stop the script and return a generic error.
    // It's not safe to expose detailed connection errors.
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Database connection failed."]);
    exit;
}

// Set the character set to utf8mb4 for full unicode support
$conn->set_charset("utf8mb4");

// Return the connection object for other scripts to use
return $conn;