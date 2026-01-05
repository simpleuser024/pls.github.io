<?php
session_start();
require_once 'config/database.php';

$database = new Database();
$db = $database->getConnection();

header('Content-Type: application/json');

$response = array('success' => false, 'errors' => array(), 'message' => '');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    $remember = isset($_POST['remember']) ? true : false;
    
    // Validation
    if (empty($email)) {
        $response['errors'][] = "Email is required";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $response['errors'][] = "Please enter a valid email address";
    }
    
    if (empty($password)) {
        $response['errors'][] = "Password is required";
    }
    
    if (empty($response['errors'])) {
        if ($db) {
            try {
                // Get user by email with prepared statement
                $query = "SELECT id, fullname, email, password, last_login FROM users WHERE email = :email AND status = 'active'";
                $stmt = $db->prepare($query);
                $stmt->bindParam(':email', $email);
                $stmt->execute();
                
                if ($stmt->rowCount() == 1) {
                    $user = $stmt->fetch(PDO::FETCH_ASSOC);
                    
                    // Verify password
                    if (password_verify($password, $user['password'])) {
                        // Update last login
                        $updateQuery = "UPDATE users SET last_login = NOW() WHERE id = :id";
                        $updateStmt = $db->prepare($updateQuery);
                        $updateStmt->bindParam(':id', $user['id']);
                        $updateStmt->execute();
                        
                        // Set session variables
                        $_SESSION['user_id'] = $user['id'];
                        $_SESSION['user_name'] = htmlspecialchars($user['fullname']);
                        $_SESSION['user_email'] = htmlspecialchars($user['email']);
                        $_SESSION['logged_in'] = true;
                        $_SESSION['session_start'] = time();
                        
                        // Set session timeout (30 minutes)
                        $_SESSION['session_timeout'] = time() + (30 * 60);
                        
                        // Set cookie for "Remember me"
                        if ($remember) {
                            $token = bin2hex(random_bytes(32));
                            setcookie('remember_token', $token, time() + (30 * 24 * 60 * 60), '/', '', true, true);
                            
                            // Store token in database
                            $tokenQuery = "UPDATE users SET remember_token = :token WHERE id = :id";
                            $tokenStmt = $db->prepare($tokenQuery);
                            $tokenStmt->bindParam(':token', $token);
                            $tokenStmt->bindParam(':id', $user['id']);
                            $tokenStmt->execute();
                        }
                        
                        $response['success'] = true;
                        $response['message'] = "Login successful!";
                        $response['user'] = array(
                            'id' => $user['id'],
                            'name' => $user['fullname'],
                            'email' => $user['email']
                        );
                    } else {
                        // Failed login attempt logging
                        error_log("Failed login attempt for email: " . $email . " from IP: " . $_SERVER['REMOTE_ADDR']);
                        $response['errors'][] = "Invalid email or password";
                    }
                } else {
                    $response['errors'][] = "Invalid email or password";
                }
            } catch(PDOException $e) {
                error_log("Login error: " . $e->getMessage());
                $response['errors'][] = "System error. Please try again later.";
            }
        } else {
            $response['errors'][] = "Database connection failed";
        }
    }
} else {
    $response['errors'][] = "Invalid request method";
}

// Add HTTP security headers
header("X-Content-Type-Options: nosniff");
header("X-Frame-Options: DENY");
header("X-XSS-Protection: 1; mode=block");

echo json_encode($response);
<?php
session_start();

header('Content-Type: application/json');

$response = array('success' => false, 'errors' => array(), 'message' => '');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    
    // Static credentials for testing
    $valid_emails = array(
        'admin@tingoline.com' => 'password123',
        'user@tingoline.com' => 'user123',
        'test@example.com' => 'test123'
    );
    
    // Validation
    if (empty($email)) {
        $response['errors'][] = "Email is required";
    }
    
    if (empty($password)) {
        $response['errors'][] = "Password is required";
    }
    
    if (empty($response['errors'])) {
        // Check if email exists and password matches
        if (array_key_exists($email, $valid_emails)) {
            if ($password === $valid_emails[$email]) {
                // Set session
                $_SESSION['logged_in'] = true;
                $_SESSION['user_email'] = $email;
                $_SESSION['user_name'] = ucfirst(explode('@', $email)[0]);
                
                $response['success'] = true;
                $response['message'] = "Login successful!";
            } else {
                $response['errors'][] = "Invalid password";
            }
        } else {
            $response['errors'][] = "Email not registered";
        }
    }
}

echo json_encode($response);
?>
?>