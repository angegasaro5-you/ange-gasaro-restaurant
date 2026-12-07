<?php
require_once 'api/config.php';
$stmt = $pdo->query("SELECT id, name, category, price_rwf AS price, description AS `desc`, image_url AS img FROM menu_items WHERE is_featured = 1");
$dbMenu = $stmt->fetchAll();

$html = file_get_contents(__DIR__ . '/index.html');
$injectScript = "<script>window.DB_MENU = " . json_encode($dbMenu) . ";</script>\n</body>";
echo str_replace("</body>", $injectScript, $html);
