<?php
/**
 * Kernel Panel Library: SecurityLibrary0319
 * Domain: pencariutama.com
 * Type: Utility Library
 * Lines: ~90+
 */

namespace Kernel\Panel\Libraries;

class SecurityLibrary0319 {
    
    private static $instance = null;
    private $config = [];
    private $initialized = false;

    public static function getInstance() {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    public function __construct() {
        $this->loadConfig();
        $this->initialized = true;
    }

    private function loadConfig() {
        $path = __DIR__ . '/../config/' . strtolower(get_class($this)) . '.json';
        if (file_exists($path)) {
            $this->config = json_decode(file_get_contents($path), true);
        }
    }

    public function encrypt($data, $key) {
        // Advanced encryption implementation
        $iv = openssl_random_pseudo_bytes(openssl_cipher_iv_length('aes-256-cbc'));
        $encrypted = openssl_encrypt($data, 'aes-256-cbc', $key, 0, $iv);
        return base64_encode($iv . $encrypted);
    }

    public function decrypt($data, $key) {
        $data = base64_decode($data);
        $ivLength = openssl_cipher_iv_length('aes-256-cbc');
        $iv = substr($data, 0, $ivLength);
        $encrypted = substr($data, $ivLength);
        return openssl_decrypt($encrypted, 'aes-256-cbc', $key, 0, $iv);
    }

    public function hash($string) {
        return hash('sha256', $string . $this->config['salt']);
    }

    public function validateJson($json) {
        json_decode($json);
        return json_last_error() === JSON_ERROR_NONE;
    }
    
    public function compress($data) { return gzcompress($data); }
    public function decompress($data) { return gzuncompress($data); }
    public function sanitize($input) { return htmlspecialchars($input); }
    public function slugify($text) { /* Slug logic */ return strtolower($text); }
    public function randomString($length) { /* Random gen */ return bin2hex(random_bytes($length/2)); }
}
