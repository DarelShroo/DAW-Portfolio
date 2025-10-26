<?php
declare(strict_types=1);

const JSON_FLAGS = JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES;

header('Content-Type: application/json; charset=utf-8');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method !== 'POST') {
    http_response_code(405);
    echo json_encode(
        [
            'success' => false,
            'errors' => ['Método no permitido. Usa una solicitud POST.'],
        ],
        JSON_FLAGS
    );
    exit;
}

$nombre = isset($_POST['nombre']) ? trim((string) $_POST['nombre']) : '';
$email = isset($_POST['email']) ? trim((string) $_POST['email']) : '';
$mensaje = isset($_POST['mensaje']) ? trim((string) $_POST['mensaje']) : '';

$errors = [];

if ($nombre === '') {
    $errors['nombre'] = 'El nombre es obligatorio.';
} else {
    $nombreNormalizado = preg_replace('/\s+/u', ' ', $nombre);
    if (!preg_match('/^[\p{L}\s]{2,}$/u', (string) $nombreNormalizado)) {
        $errors['nombre'] = 'El nombre solo puede contener letras y espacios.';
    } else {
        $nombre = $nombreNormalizado;
    }
}

if ($email === '') {
    $errors['email'] = 'El correo electrónico es obligatorio.';
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Introduce un correo electrónico válido.';
} else {
    $email = strtolower($email);
}

if ($mensaje === '') {
    $errors['mensaje'] = 'El mensaje es obligatorio.';
} else {
    $mensajeFiltrado = strip_tags($mensaje);
    if (mb_strlen($mensajeFiltrado) < 10) {
        $errors['mensaje'] = 'El mensaje debe tener al menos 10 caracteres.';
    } else {
        $mensaje = $mensajeFiltrado;
    }
}

if ($errors !== []) {
    http_response_code(422);
    echo json_encode(
        [
            'success' => false,
            'errors' => $errors,
        ],
        JSON_FLAGS
    );
    exit;
}

echo json_encode(
    [
        'success' => true,
        'data' => [
            'nombre' => $nombre,
            'email' => $email,
            'mensaje' => $mensaje,
        ],
    ],
    JSON_FLAGS
);

exit;
