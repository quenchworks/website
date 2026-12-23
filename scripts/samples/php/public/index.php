<?php
require __DIR__ . "/../vendor/autoload.php";
echo "sample ok ", interface_exists("Psr\\Log\\LoggerInterface") ? "psr/log" : exit(1), "\n";
