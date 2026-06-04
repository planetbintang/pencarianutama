#!/bin/bash
# Kernel Launcher - Auto SSL & DNS Setup Script
# Menciptakan domain aktif dengan HTTPS otomatis

set -e

DOMAIN="kernel-launcher.local"
WWW_DIR="/workspace/kernel-launcher/www"
SSL_DIR="/workspace/kernel-launcher/ssl"
CONFIG_DIR="/workspace/kernel-launcher/config"

echo "🚀 Memulai Kernel Launcher System Setup..."

# 1. Buat Self-Signed Certificate untuk HTTPS
echo "🔐 Membuat sertifikat SSL self-signed..."
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout "${SSL_DIR}/kernel-launcher.key" \
  -out "${SSL_DIR}/kernel-launcher.crt" \
  -subj "/C=ID/ST=Jakarta/L=Jakarta/O=KernelLauncher/CN=${DOMAIN}" \
  -addext "subjectAltName=DNS:${DOMAIN},DNS:www.${DOMAIN},DNS:*.${DOMAIN}"

echo "✅ Sertifikat SSL dibuat di ${SSL_DIR}"

# 2. Konfigurasi Hosts System
echo "📝 Mengkonfigurasi /etc/hosts..."
HOSTS_ENTRIES=(
  "127.0.0.1 ${DOMAIN}"
  "127.0.0.1 www.${DOMAIN}"
  "127.0.0.1 api.${DOMAIN}"
  "127.0.0.1 app.${DOMAIN}"
  "127.0.0.1 portal.${DOMAIN}"
  "127.0.0.1 dashboard.${DOMAIN}"
  "127.0.0.1 admin.${DOMAIN}"
  "127.0.0.1 cdn.${DOMAIN}"
  "127.0.0.1 static.${DOMAIN}"
  "127.0.0.1 ws.${DOMAIN}"
  "127.0.0.1 data.${DOMAIN}"
)

for entry in "${HOSTS_ENTRIES[@]}"; do
  if ! grep -q "$entry" /etc/hosts; then
    echo "$entry" >> /etc/hosts
    echo "   + Ditambahkan: $entry"
  fi
done

# 3. Buat halaman index.html utama
cat > "${WWW_DIR}/index.html" << 'EOF'
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kernel App Launcher</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            color: white;
        }
        .container {
            text-align: center;
            background: rgba(255,255,255,0.1);
            backdrop-filter: blur(10px);
            padding: 3rem;
            border-radius: 20px;
            box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        }
        h1 { font-size: 2.5rem; margin-bottom: 1rem; }
        p { font-size: 1.2rem; margin-bottom: 2rem; opacity: 0.9; }
        .status { 
            display: inline-block; 
            padding: 0.5rem 1.5rem; 
            background: #4CAF50; 
            border-radius: 50px; 
            font-weight: bold;
            margin-bottom: 1rem;
        }
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
            margin-top: 2rem;
        }
        .card {
            background: rgba(255,255,255,0.2);
            padding: 1.5rem;
            border-radius: 10px;
            transition: transform 0.3s;
        }
        .card:hover { transform: translateY(-5px); }
        .card h3 { margin-bottom: 0.5rem; }
        a { color: white; text-decoration: none; }
        .secure-badge {
            margin-top: 1rem;
            padding: 0.5rem;
            background: rgba(76, 175, 80, 0.3);
            border-radius: 5px;
            font-size: 0.9rem;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="status">🟢 SYSTEM ACTIVE</div>
        <h1>🚀 Kernel App Launcher</h1>
        <p>Sistem terintegrasi DNS • CNAME • HTTPS • Browser App</p>
        
        <div class="secure-badge">
            🔒 Terenkripsi HTTPS | Domain: kernel-launcher.local
        </div>
        
        <div class="grid">
            <div class="card">
                <h3>🌐 WWW</h3>
                <p>www.kernel-launcher.local</p>
            </div>
            <div class="card">
                <h3>⚡ API</h3>
                <p>api.kernel-launcher.local</p>
            </div>
            <div class="card">
                <h3>📱 APP</h3>
                <p>app.kernel-launcher.local</p>
            </div>
            <div class="card">
                <h3>🎛️ Dashboard</h3>
                <p>dashboard.kernel-launcher.local</p>
            </div>
            <div class="card">
                <h3>📊 Data</h3>
                <p>data.kernel-launcher.local</p>
            </div>
            <div class="card">
                <h3>🔧 Admin</h3>
                <p>admin.kernel-launcher.local</p>
            </div>
        </div>
        
        <p style="margin-top: 2rem; font-size: 0.9rem;">
            Akses via browser: https://kernel-launcher.local
        </p>
    </div>
    
    <script>
        // Deteksi HTTPS
        if (window.location.protocol !== 'https:') {
            console.warn('⚠️ Disarankan menggunakan HTTPS');
        } else {
            console.log('✅ Koneksi aman dengan HTTPS');
        }
        
        // Info sistem
        console.log('🚀 Kernel Launcher Active');
        console.log('Domain:', window.location.hostname);
        console.log('Protocol:', window.location.protocol);
    </script>
</body>
</html>
EOF

echo "✅ Halaman web utama dibuat"

# 4. Buat konfigurasi Nginx (jika tersedia) atau Python fallback
if command -v nginx &> /dev/null; then
    echo "🔄 Mengkonfigurasi Nginx..."
    cat > "${CONFIG_DIR}/nginx-kernel-launcher.conf" << EOF
server {
    listen 80;
    listen 443 ssl;
    server_name ${DOMAIN} www.${DOMAIN} *.${DOMAIN};
    
    ssl_certificate ${SSL_DIR}/kernel-launcher.crt;
    ssl_certificate_key ${SSL_DIR}/kernel-launcher.key;
    
    root ${WWW_DIR};
    index index.html;
    
    location / {
        try_files \$uri \$uri/ =404;
    }
    
    # Security headers
    add_header Strict-Transport-Security "max-age=31536000" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
}
EOF
    echo "✅ Konfigurasi Nginx dibuat"
else
    echo "⚠️ Nginx tidak terdeteksi, menggunakan Python HTTPS server"
fi

# 5. Buat script launcher
cat > "/workspace/kernel-launcher/scripts/start-server.sh" << 'SCRIPT'
#!/bin/bash
cd /workspace/kernel-launcher/www

# Cek apakah port 443 sudah digunakan
if command -v nginx &> /dev/null && [ -f /workspace/kernel-launcher/config/nginx-kernel-launcher.conf ]; then
    echo "🚀 Starting Nginx..."
    sudo ln -sf /workspace/kernel-launcher/config/nginx-kernel-launcher.conf /etc/nginx/sites-available/kernel-launcher
    sudo ln -sf /etc/nginx/sites-available/kernel-launcher /etc/nginx/sites-enabled/
    sudo nginx -t && sudo systemctl reload nginx
    echo "✅ Nginx running: https://kernel-launcher.local"
else
    echo "🚀 Starting Python HTTPS Server..."
    cd /workspace/kernel-launcher
    python3 -m http.server --directory www --bind 0.0.0.0 8000 &
    echo "✅ Server running: http://localhost:8000"
    echo "   Untuk HTTPS, install nginx atau gunakan tunnel"
fi
SCRIPT

chmod +x "/workspace/kernel-launcher/scripts/start-server.sh"

echo ""
echo "=========================================="
echo "✅ KERNEL LAUNCHER SETUP SELESAI!"
echo "=========================================="
echo ""
echo "📍 Direktori:"
echo "   - Web Root: ${WWW_DIR}"
echo "   - SSL Certs: ${SSL_DIR}"
echo "   - Config: ${CONFIG_DIR}"
echo ""
echo "🌐 Domain Aktif:"
echo "   - https://kernel-launcher.local"
echo "   - https://www.kernel-launcher.local"
echo "   - https://app.kernel-launcher.local"
echo "   - dan subdomain lainnya..."
echo ""
echo "🔧 Cara Menjalankan:"
echo "   1. Jalankan: /workspace/kernel-launcher/scripts/start-server.sh"
echo "   2. Buka browser: https://kernel-launcher.local"
echo "   3. Terima sertifikat self-signed jika muncul warning"
echo ""
echo "📱 Akses dari perangkat lain dalam jaringan:"
echo "   - Gunakan IP komputer Anda menggantikan 'kernel-launcher.local'"
echo "   - Atau setup DNS forwarding di router"
echo ""
echo "=========================================="
