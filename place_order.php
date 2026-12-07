<?php
header('Content-Type: application/json');
require_once 'config.php';

$data = json_decode(file_get_contents('php://input'), true);

$customer_name = trim($data['customer_name'] ?? '');
$phone         = trim($data['phone'] ?? '');
$order_type    = $data['order_type'] ?? 'takeaway';
$items         = $data['items'] ?? [];

if (!$customer_name || !$phone || empty($items)) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid order payload']);
    exit;
}

$total_rwf = 0;
foreach ($items as $item) {
    $total_rwf += ((int)$item['price']) * ((int)$item['qty']);
}

$order_ref = 'ORD-' . random_int(100000, 999999);

$pdo->beginTransaction();
try {
    $stmt = $pdo->prepare("INSERT INTO orders (order_ref, customer_name, phone, order_type, total_rwf) VALUES (?, ?, ?, ?, ?)");
    $stmt->execute([$order_ref, $customer_name, $phone, $order_type, $total_rwf]);
    $order_id = $pdo->lastInsertId();

    $itemStmt = $pdo->prepare("INSERT INTO order_items (order_id, item_name, quantity, unit_price_rwf) VALUES (?, ?, ?, ?)");
    foreach ($items as $item) {
        $itemStmt->execute([$order_id, $item['name'], (int)$item['qty'], (int)$item['price']]);
    }

    $pdo->commit();
    echo json_encode(['success' => true, 'order_ref' => $order_ref, 'total_rwf' => $total_rwf]);
} catch (Exception $e) {
    $pdo->rollBack();
    http_response_code(500);
    echo json_encode(['error' => 'Order failed']);
}
