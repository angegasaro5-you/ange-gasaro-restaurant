<?php
header('Content-Type: application/json');
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$guest_name       = trim($_POST['guest_name'] ?? '');
$phone            = trim($_POST['phone'] ?? '');
$reservation_date = $_POST['reservation_date'] ?? '';
$reservation_time = $_POST['reservation_time'] ?? '';
$guests           = (int)($_POST['guests'] ?? 2);
$seating_area     = trim($_POST['seating_area'] ?? 'Main Dining Room');
$special_notes    = trim($_POST['special_notes'] ?? '');

if (!$guest_name || !$phone || !$reservation_date || !$reservation_time) {
    http_response_code(400);
    echo json_encode(['error' => 'Missing required fields']);
    exit;
}

$booking_ref = 'AG-' . random_int(100000, 999999);

$stmt = $pdo->prepare("
    INSERT INTO reservations (booking_ref, guest_name, phone, reservation_date, reservation_time, guests, seating_area, special_notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
");
$stmt->execute([$booking_ref, $guest_name, $phone, $reservation_date, $reservation_time, $guests, $seating_area, $special_notes]);

echo json_encode(['success' => true, 'booking_ref' => $booking_ref]);
