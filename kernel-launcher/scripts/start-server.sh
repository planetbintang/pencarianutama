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
