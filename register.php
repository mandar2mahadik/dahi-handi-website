<?php
// Establish database connection
$conn = new mysqli("127.0.0.1", "root", "", "govinda_db", 3307);

if ($conn->connect_error) {
    die("Connection Failed: " . $conn->connect_error);
}

// Get form values
$name = $_POST['name'];
$dob = $_POST['dob'];
$aadhaar = $_POST['aadhaar'];
$phone = $_POST['phone'];
$tshirt = $_POST['tshirt_size'];
$short = $_POST['short_size'];

// Handle Image Upload
$target_dir = "uploads/";
if (!is_dir($target_dir)) {
    mkdir($target_dir, 0777, true);
}

// Generate a unique file name to prevent overwriting
$image_name = time() . '_' . basename($_FILES["profile_image"]["name"]);
$target_file = $target_dir . $image_name;

if (move_uploaded_file($_FILES["profile_image"]["tmp_name"], $target_file)) {
    // Insert into database with new fields
    $sql = "INSERT INTO registrations 
    (name, dob, aadhaar, phone, tshirt_size, short_size, image_path) 
    VALUES 
    ('$name', '$dob', '$aadhaar', '$phone', '$tshirt', '$short', '$target_file')";

    if ($conn->query($sql) === TRUE) {
        echo "<script>
                alert('Registration Successful!');
                window.location='index.html';
              </script>";
    } else {
        echo "Error: " . $conn->error;
    }
} else {
    echo "<script>
            alert('Sorry, there was an error uploading your file.'); 
            window.history.back();
          </script>";
}

$conn->close();
?>