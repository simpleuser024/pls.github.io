<?php
require_once 'config/database.php';

$database = new Database();
$db = $database->getConnection();

if ($db) {
    echo "<h2 style='color: green;'>✅ Database Connection Successful!</h2>";
    
    // Try to create table if not exists
    try {
        $create_table = "CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            fullname VARCHAR(100) NOT NULL,
            email VARCHAR(100) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )";
        
        $db->exec($create_table);
        echo "<p>✅ Users table is ready</p>";
        
        // Check if table has data
        $stmt = $db->query("SELECT COUNT(*) as count FROM users");
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        echo "<p>📊 Total users in database: " . $result['count'] . "</p>";
        
    } catch(PDOException $e) {
        echo "<p style='color: red;'>❌ Table error: " . $e->getMessage() . "</p>";
    }
    
} else {
    echo "<h2 style='color: red;'>❌ Database Connection Failed!</h2>";
    echo "<p>Please check:</p>";
    echo "<ol>";
    echo "<li>MySQL service is running</li>";
    echo "<li>Database 'tingoline_db' exists</li>";
    echo "<li>Username and password in database.php</li>";
    echo "</ol>";
}

echo "<br><a href='../singin.html'>Go to Signup Page</a> | ";
echo "<a href='../longin.html'>Go to Login Page</a>";
?>