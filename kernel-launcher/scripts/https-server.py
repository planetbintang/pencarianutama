#!/usr/bin/env python3
"""
Kernel Launcher - HTTPS Web Server
Server HTTPS dengan SSL untuk semua subdomain kernel-launcher.local
Berfungsi seperti XAMPP untuk jaringan lokal
"""

import http.server
import ssl
import socketserver
import os
import sys
import threading
import webbrowser
from pathlib import Path

# Konfigurasi
PORT = 443  # Port HTTPS standar
ALT_PORT = 8443  # Port alternatif jika 443 digunakan
HOST = "0.0.0.0"
WWW_DIR = "/workspace/kernel-launcher/www"
SSL_CERT = "/workspace/kernel-launcher/ssl/kernel-launcher.crt"
SSL_KEY = "/workspace/kernel-launcher/ssl/kernel-launcher.key"

class KernelLauncherHandler(http.server.SimpleHTTPRequestHandler):
    """Custom handler dengan support multi-domain"""
    
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=WWW_DIR, **kwargs)
    
    def do_GET(self):
        # Log request
        domain = self.headers.get('Host', 'localhost').split(':')[0]
        print(f"🌐 [{self.command}] {domain}{self.path} from {self.client_address[0]}")
        
        # Handle semua subdomain ke directory yang sama
        if self.path == '/':
            self.path = '/index.html'
        
        return super().do_GET()
    
    def log_message(self, format, *args):
        """Custom logging"""
        domain = self.headers.get('Host', 'localhost')
        print(f"🔒 HTTPS | {domain} | {format % args}")

def create_https_server(port):
    """Membuat HTTPS server dengan SSL"""
    
    if not os.path.exists(SSL_CERT) or not os.path.exists(SSL_KEY):
        print("❌ Sertifikat SSL tidak ditemukan!")
        print("   Jalankan setup-complete.sh terlebih dahulu")
        return None
    
    # Buat context SSL
    context = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    context.load_cert_chain(certfile=SSL_CERT, keyfile=SSL_KEY)
    
    # Buat server
    with socketserver.TCPServer((HOST, port), KernelLauncherHandler) as httpd:
        httpd.socket = context.wrap_socket(httpd.socket, server_side=True)
        
        print("\n" + "="*60)
        print("🚀 KERNEL LAUNCHER - HTTPS SERVER ACTIVE")
        print("="*60)
        print(f"\n📍 Web Root: {WWW_DIR}")
        print(f"🔒 SSL Enabled: {SSL_CERT}")
        print(f"🌐 Listening: https://{HOST}:{port}")
        print("\n🌍 Domain Aktif:")
        print("   • https://kernel-launcher.local")
        print("   • https://www.kernel-launcher.local")
        print("   • https://app.kernel-launcher.local")
        print("   • https://api.kernel-launcher.local")
        print("   • https://dashboard.kernel-launcher.local")
        print("   • https://admin.kernel-launcher.local")
        print("   • dan semua *.kernel-launcher.local")
        print("\n📱 Akses dari Browser:")
        print("   1. Buka: https://kernel-launcher.local")
        print("   2. Terima sertifikat self-signed (klik Advanced → Proceed)")
        print("   3. Sistem siap digunakan!")
        print("\n🔗 Akses dari Perangkat Lain di Jaringan:")
        print("   • Gunakan IP komputer Anda")
        print("   • Contoh: https://192.168.1.100:" + str(port))
        print("   • Setup DNS di router untuk domain custom")
        print("\n⚠️  Tekan Ctrl+C untuk stop server")
        print("="*60 + "\n")
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n🛑 Server stopped by user")
            sys.exit(0)

def run_server():
    """Main function untuk menjalankan server"""
    
    # Cek direktori www
    if not os.path.exists(WWW_DIR):
        print(f"❌ Directory {WWW_DIR} tidak ditemukan!")
        sys.exit(1)
    
    # Coba port 443 dulu, jika gagal gunakan port alternatif
    port = PORT
    
    # Cek apakah port sudah digunakan
    import socket
    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    result = sock.connect_ex(('127.0.0.1', port))
    sock.close()
    
    if result == 0:
        print(f"⚠️  Port {port} sudah digunakan, menggunakan port {ALT_PORT}")
        port = ALT_PORT
    
    # Jalankan server
    create_https_server(port)

if __name__ == "__main__":
    print("🔍 Memeriksa konfigurasi...")
    
    # Verifikasi file yang diperlukan
    required_files = [
        SSL_CERT,
        SSL_KEY,
        f"{WWW_DIR}/index.html"
    ]
    
    missing = [f for f in required_files if not os.path.exists(f)]
    
    if missing:
        print("❌ File berikut tidak ditemukan:")
        for f in missing:
            print(f"   - {f}")
        print("\n💡 Jalankan: /workspace/kernel-launcher/scripts/setup-complete.sh")
        sys.exit(1)
    
    print("✅ Semua file konfigurasi ditemukan")
    run_server()
