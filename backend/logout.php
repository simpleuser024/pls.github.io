<?php
session_start();

// Destroy all session variables
$_SESSION = array();

// Destroy the session
session_destroy();

// Return to home page
header("Location: ../main.html");
exit();
?>