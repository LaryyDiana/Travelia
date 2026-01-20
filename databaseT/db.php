<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "travelia";

// Creează conexiunea
$conn = new mysqli($servername, $username, $password, $dbname);

// Verifică conexiunea
if ($conn->connect_error) {
    die(json_encode([
        "success" => false,
        "error" => "Eroare la conectare la baza de date"
    ]));
}
?>
