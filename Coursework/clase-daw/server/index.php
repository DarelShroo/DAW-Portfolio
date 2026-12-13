<?php

/**
 * Valida un código de barras EAN-13.
 *
 * @param string $codigo El código de barras a validar.
 * @return bool True si el código es válido, false en caso contrario.
 */
function validarCodigoBarras($codigo) {
    // Comprobar que el código tenga 13 dígitos y sea numérico.
    if (!is_numeric($codigo) || strlen($codigo) != 13) {
        return false;
    }

    $impares = 0;
    $pares = 0;

    // Sumar los dígitos en posiciones pares e impares.
    for ($i = 0; $i < 12; $i++) {
        if (($i + 1) % 2 == 0) {
            $pares += intval($codigo[$i]);
        } else {
            $impares += intval($codigo[$i]);
        }
    }

    // Calcular la suma total ponderada.
    $suma_total = $impares + ($pares * 3);

    // Calcular el dígito de control.
    $digito_control = 10 - ($suma_total % 10);
    if ($digito_control == 10) {
        $digito_control = 0;
    }

    // Comparar el dígito de control calculado con el del código.
    return $digito_control == intval(substr($codigo, -1));
}

$file = 'code.txt';
if (file_exists($file)) {
    $content = file_get_contents($file);
    $codigos = explode("\n", trim($content));

    echo "<h1>Códigos de Barras:</h1>";
    echo "<ul>";
    foreach ($codigos as $codigo) {
        if (empty($codigo)) continue;
        $estado = validarCodigoBarras($codigo) ? 'Válido' : 'Inválido';
        echo "<li>" . htmlspecialchars($codigo) . " - <strong>" . $estado . "</strong></li>";
    }
    echo "</ul>";
} else {
    echo "<h1>Error:</h1>";
    echo "<p>No se pudo encontrar el archivo 'code.txt'.</p>";
}
?>
