<?php

$conn = mysqli_connect("localhost","root","","zeuscart");

$result = mysqli_query($conn,
"SELECT product_id,title,price FROM products_table LIMIT 10");

$data = array();

while($row = mysqli_fetch_assoc($result))
{
    $data[] = $row;
}

header('Content-Type: application/json');
echo json_encode($data);