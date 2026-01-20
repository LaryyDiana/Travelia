<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

include "db.php";

$data = json_decode(file_get_contents("php://input"), true); // asta ia JSON-ul

if (!$data) {
    echo json_encode(["success" => false, "error" => "No data received"]);
    exit;
}

$email = $data['email'] ?? '';
$plainPassword = $data['password'] ?? '';

if (!$email || !$plainPassword) {
    echo json_encode(["success" => false, "error" => "Email și parola sunt obligatorii"]);
    exit;
}

$password = password_hash($plainPassword, PASSWORD_DEFAULT);

// Verificăm dacă emailul există deja
$check = $conn->query("SELECT * FROM users WHERE email='$email'");
if ($check && $check->num_rows > 0) {
    echo json_encode(["success" => false, "error" => "Emailul există deja"]);
    exit;
}

// Inserăm userul
$sql = "INSERT INTO users (email, password) VALUES ('$email', '$password')";
if ($conn->query($sql) === TRUE) {
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false, "error" => $conn->error]);
}
