<?php
// convertir_csv_a_json.php
// Uso: php convertir_csv_a_json.php
// Lee lista.csv y inventario-articulos.csv (ISO-8859-1 ; delimitador ';')
// Produce productos_normalizados.json y articulos_normalizados.json (UTF-8)

function normalizar_nombre(string $nombre): string {
    // pasar a UTF-8 (si viene en ISO-8859-1)
    $nombre = mb_convert_encoding($nombre, 'UTF-8', 'ISO-8859-1');
    $nombre = mb_strtolower($nombre, 'UTF-8');

    // eliminar acentos/transliterar
    $nombre = iconv('UTF-8', 'ASCII//TRANSLIT', $nombre);
    if ($nombre === false) {
        // en caso iconv falle, seguir con la cadena original
        $nombre = mb_strtolower($nombre, 'UTF-8');
    }

    // reemplazar varios espacios por uno y trim
    $nombre = preg_replace('/\s+/', ' ', $nombre);
    $nombre = trim($nombre);

    // sustituir 'cong.' o 'cong' por 'congelado' (palabra completa)
    $nombre = preg_replace('/\bcong\.?\b/i', 'congelado', $nombre);

    return $nombre;
}

function normalizar_unidad(string $unidad): string {
    $unidad = mb_convert_encoding($unidad, 'UTF-8', 'ISO-8859-1');
    $unidad = mb_strtolower(trim($unidad), 'UTF-8');
    $unidad = str_replace('.', '', $unidad);

    $equivalencias = [
        'kg' => 'kg', 'kilo' => 'kg', 'kilogramo' => 'kg',
        'l' => 'l', 'lt' => 'l', 'lts' => 'l', 'litro' => 'l',
        'u' => 'u', 'unidad' => 'u', 'unid' => 'u'
    ];

    return $equivalencias[$unidad] ?? $unidad;
}

function formatear_precio(string $precio): string {
    $precio = mb_convert_encoding($precio, 'UTF-8', 'ISO-8859-1');
    $precio = trim($precio);

    // Si tiene coma decimal preferimos coma
    if (strpos($precio, ',') !== false) {
        // quitar todo lo que no sea dígito o coma
        $precio = preg_replace('/[^\d,]/u', '', $precio);
        $partes = explode(',', $precio);
        if (count($partes) === 2) {
            $enteros = $partes[0] === '' ? '0' : $partes[0];
            $decimales = str_pad(substr($partes[1], 0, 2), 2, '0');
            return $enteros . ',' . $decimales;
        }
    }

    // Si tiene punto decimal lo convertimos a coma
    if (strpos($precio, '.') !== false) {
        $precio = preg_replace('/[^\d.]/u', '', $precio);
        $partes = explode('.', $precio);
        if (count($partes) === 2) {
            $enteros = $partes[0] === '' ? '0' : $partes[0];
            $decimales = str_pad(substr($partes[1], 0, 2), 2, '0');
            return $enteros . ',' . $decimales;
        }
    }

    // Si no hay separador decimal, intentar extraer dígitos y añadir ,00
    $solo_digitos = preg_replace('/\D+/', '', $precio);
    if ($solo_digitos !== '') {
        return $solo_digitos . ',00';
    }

    return '0,00';
}

function procesar_csv(string $ruta, string $salidaJson) {
    if (!file_exists($ruta)) {
        echo "No existe el fichero: $ruta\n";
        return;
    }

    $handle = fopen($ruta, 'r');
    if ($handle === false) {
        echo "Error abriendo: $ruta\n";
        return;
    }

    $resultados = [];
    $primera = true;

    while (($fila = fgetcsv($handle, 0, ';')) !== false) {
        // saltar fila de cabecera (primera fila)
        if ($primera) {
            $primera = false;
            continue;
        }

        // seguridad: si la fila tiene menos de 3 columnas saltar
        if (count($fila) < 3) {
            continue;
        }

        $nombre = normalizar_nombre($fila[0]);
        $unidad = normalizar_unidad($fila[1]);
        $precio = formatear_precio($fila[2]);

        $resultados[] = [
            'nombre' => $nombre,
            'unidad' => $unidad,
            'precio_unidad' => $precio
        ];
    }

    fclose($handle);

    // guardar JSON en UTF-8, bonito
    $json = json_encode($resultados, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    if ($json === false) {
        echo "Error convirtiendo a JSON: " . json_last_error_msg() . "\n";
        return;
    }

    file_put_contents($salidaJson, $json);
    echo "Generado: $salidaJson (" . count($resultados) . " registros)\n";
}

// Ejecutar para los dos ficheros
procesar_csv('lista.csv', 'productos_normalizados.json');
procesar_csv('inventario-articulos.csv', 'articulos_normalizados.json');
