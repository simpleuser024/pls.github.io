<?php
session_start();
require_once 'config/database.php';

$database = new Database();
$db = $database->getConnection();

header('Content-Type: application/json');

$response = array('success' => false, 'errors' => array(), 'message' => '');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $fullname = trim($_POST['fullname'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    $cpassword = $_POST['cpassword'] ?? '';
    
    // Validation
    if (empty($fullname)) {
        $response['errors'][] = "Full name is required";
    } elseif (strlen($fullname) < 2) {
        $response['errors'][] = "Full name must be at least 2 characters";
    }
    
    if (empty($email)) {
        $response['errors'][] = "Email is required";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $response['errors'][] = "Invalid email format";
    }
    
    if (empty($password)) {
        $response['errors'][] = "Password is required";
    } elseif (strlen($password) < 6) {
        $response['errors'][] = "Password must be at least 6 characters";
    }
    
    if ($password !== $cpassword) {
        $response['errors'][] = "Passwords do not match";
    }
    
    if (empty($response['errors'])) {
        if ($db) {
            try {
                // Check if email already exists
                $check_query = "SELECT id FROM users WHERE email = :email";
                $check_stmt = $db->prepare($check_query);
                $check_stmt->bindParam(':email', $email);
                $check_stmt->execute();
                
                if ($check_stmt->rowCount() > 0) {
                    $response['errors'][] = "Email already registered";
                } else {
                    // Hash password
                    $hashed_password = password_hash($password, PASSWORD_DEFAULT);
                    
                    // Insert user
                    $query = "INSERT INTO users (fullname, email, password) 
                             VALUES (:fullname, :email, :password)";
                    
                    $stmt = $db->prepare($query);
                    $stmt->bindParam(':fullname', $fullname);
                    $stmt->bindParam(':email', $email);
                    $stmt->bindParam(':password', $hashed_password);
                    
                    if ($stmt->execute()) {
                        $response['success'] = true;
                        $response['message'] = "Registration successful! You can now login.";
                    } else {
                        $response['errors'][] = "Registration failed. Please try again.";
                    }
                }
            } catch(PDOException $e) {
                $response['errors'][] = "Database error: " . $e->getMessage();
            }
        } else {
            $response['errors'][] = "Database connection failed";
        }
    }
} else {
    $response['errors'][] = "Invalid request method";
}

echo json_encode($response);
?>