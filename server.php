<?php

/**
 * Laravel - A PHP Framework For Web Artisans
 *
 * Este archivo permite emular la funcionalidad "mod_rewrite" de Apache desde el
 * servidor web integrado de PHP. Así puedes probar la aplicación Laravel sin
 * necesidad de tener un servidor web "real" instalado.
 */

$uri = urldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));

if ($uri !== '/' && file_exists(__DIR__.'/public'.$uri)) {
    return false;
}

require_once __DIR__.'/public/index.php';
