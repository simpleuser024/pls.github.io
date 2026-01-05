<?php
session_start();

header('Content-Type: application/json');

$response = array('logged_in' => false, 'user' => null);

if (isset($_SESSION['logged_in']) && $_SESSION['logged_in'] === true) {
    $response['logged_in'] = true;
    $response['user'] = array(
        'id' => $_SESSION['user_id'] ?? null,
        'name' => $_SESSION['user_name'] ?? null,
        'email' => $_SESSION['user_email'] ?? null
    );
}

echo json_encode($response);
?>