<?php
//permitem la React sa faca request cross-origin
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

//includem conectiunea la baza de date
include "db.php";

//preluam datele din request JSON
$data = json_decode(file_get_contents("php://input"), true);

//verific daca datele exista
if (!$data) {
    echo json_encode(["success" => false, "error" => "No data received"]);
    exit;
}

//luam email si parola din JSON
$email = $data['email'] ?? '';
$password = $data['password'] ?? '';

//Verificam ca acestea sa fie completate
if (!$email || !$password) {
    echo json_encode([
        "success" => false,
        "error" => "Email și parola sunt obligatorii"
    ]);
    exit;
}

//Cautam userul i baza de date
$result = $conn->query("SELECT * FROM users WHERE email='$email'");

if ($result && $result->num_rows > 0) {
    $user = $result->fetch_assoc();

    //Verificam parola
    if (password_verify($password, $user['password'])) {
        echo json_encode(["success" => true]);
        exit;
    }
}

//daca nu exista user sau parola e gresita atunci afisam un mesaj
echo json_encode([
    "success" => false,
    "error" => "Email sau parola gresite"
]);
