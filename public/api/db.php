
<?php
$servername = "localhost";
$username = "u508480125_inymartacademy";
$password = "Inymartacademy@123";
$dbname = "u508480125_inymartacademy";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);
// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
} 

?>