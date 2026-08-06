<?php
// Quick database check
try {
    $mysqli = new mysqli('127.0.0.1', 'root', '', 'sistem-peminjaman-sarpras');

    if ($mysqli->connect_error) {
        die('Database connection failed: ' . $mysqli->connect_error);
    }

    // Check activity_log table
    $result = $mysqli->query("SELECT COUNT(*) as count FROM activity_log");
   if ($result) {
        $row = $result->fetch_assoc();
        echo "Activity Log Records: " . $row['count'] . "\n";
    }

    // Check first few records
    $result = $mysqli->query("SELECT * FROM activity_log LIMIT 3");
    if ($result && $result->num_rows > 0) {
        echo "\nFirst 3 records:\n";
        while ($row = $result->fetch_assoc()) {
            echo json_encode($row) . "\n";
        }
    } else {
        echo "\nNo records found in activity_log\n";
    }

    $mysqli->close();
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
?>
