<?php

use Illuminate\Foundation\Application;
use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

foreach ([
    __DIR__.'/laravel/storage/framework/cache/data',
    __DIR__.'/laravel/storage/framework/sessions',
    __DIR__.'/laravel/storage/framework/views',
    __DIR__.'/laravel/storage/logs',
    __DIR__.'/laravel/bootstrap/cache',
] as $dir) {
    if (! is_dir($dir)) {
        @mkdir($dir, 0755, true);
    }
}

if (file_exists($maintenance = __DIR__.'/laravel/storage/framework/maintenance.php')) {
    require $maintenance;
}

require __DIR__.'/laravel/vendor/autoload.php';

/** @var Application $app */
$app = require_once __DIR__.'/laravel/bootstrap/app.php';
$app->usePublicPath(__DIR__);

$app->handleRequest(Request::capture());
