# 🚀 Kernel App Launcher - Sistem Terintegrasi

[![CI/CD](https://github.com/YOUR_USERNAME/kernel-launcher/actions/workflows/auto-deploy.yml/badge.svg)](https://github.com/YOUR_USERNAME/kernel-launcher/actions/workflows/auto-deploy.yml)
[![Issues](https://img.shields.io/github/issues/YOUR_USERNAME/kernel-launcher)](https://github.com/YOUR_USERNAME/kernel-launcher/issues)
[![Pull Requests](https://img.shields.io/github/issues-pr/YOUR_USERNAME/kernel-launcher)](https://github.com/YOUR_USERNAME/kernel-launcher/pulls)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Sistem lengkap untuk menjalankan aplikasi web lokal dengan domain aktif, HTTPS, dan dukungan multi-perangkat seperti XAMPP.

## ✨ Fitur GitHub Integration

Ketika dipublish ke GitHub, sistem otomatis memiliki:

- **🤖 CI/CD Pipeline** - Auto validation, build, & deploy
- **📋 Issue Templates** - Bug reports, feature requests, installation issues
- **🔀 PR Templates** - Structured pull request process
- **📊 Auto Documentation** - SYSTEM_INFO.md auto-generated
- **🎯 Release Automation** - One-command releases dengan artifacts

Lihat [Panduan GitHub](.github/GITHUB_SETUP_GUIDE.md) untuk detail lengkap!

## ✅ Fitur Utama

- **🔒 HTTPS Otomatis** - Sertifikat SSL self-signed terinstall
- **🌐 Multi-Domain** - Support semua subdomain *.kernel-launcher.local
- **📱 Browser App** - Tampilan aktif di semua browser
- **🔗 Jaringan Lokal** - Akses dari perangkat lain dalam jaringan
- **⚡ Quick Launch** - Server langsung aktif dengan satu perintah

## 📁 Struktur Direktori

```
/workspace/kernel-launcher/
├── .github/           # GitHub integration (auto-activated on publish)
│   ├── workflows/
│   │   └── auto-deploy.yml      # CI/CD pipeline
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml       # Template laporan bug
│   │   ├── feature_request.yml  # Template fitur baru
│   │   └── installation.yml     # Template masalah instalasi
│   ├── PULL_REQUEST_TEMPLATE/
│   │   └── pull_request_template.md
│   └── GITHUB_SETUP_GUIDE.md    # Panduan lengkap
├── config/          # Konfigurasi sistem
├── www/             # Web root (file HTML/CSS/JS)
├── ssl/             # Sertifikat SSL
│   ├── kernel-launcher.crt
│   └── kernel-launcher.key
├── scripts/         # Script executable
│   ├── setup-complete.sh    # Setup otomatis
│   ├── https-server.py      # HTTPS server
│   └── start-server.sh      # Quick launcher
├── logs/            # Log server
└── README.md        # Dokumentasi ini
```

## 🌍 Domain Aktif

Semua domain berikut sudah terkonfigurasi di `/etc/hosts`:

| Domain | URL |
|--------|-----|
| Main | https://kernel-launcher.local:8443 |
| WWW | https://www.kernel-launcher.local:8443 |
| App | https://app.kernel-launcher.local:8443 |
| API | https://api.kernel-launcher.local:8443 |
| Portal | https://portal.kernel-launcher.local:8443 |
| Dashboard | https://dashboard.kernel-launcher.local:8443 |
| Admin | https://admin.kernel-launcher.local:8443 |
| CDN | https://cdn.kernel-launcher.local:8443 |
| Static | https://static.kernel-launcher.local:8443 |
| WebSocket | https://ws.kernel-launcher.local:8443 |
| Data | https://data.kernel-launcher.local:8443 |

## 🚀 Cara Menjalankan

### Metode 1: Quick Start
```bash
/workspace/kernel-launcher/scripts/start-server.sh
```

### Metode 2: Python HTTPS Server
```bash
python3 /workspace/kernel-launcher/scripts/https-server.py
```

### Metode 3: Background Service
```bash
nohup python3 /workspace/kernel-launcher/scripts/https-server.py > /workspace/kernel-launcher/logs/server.log 2>&1 &
```

## 📤 Publish ke GitHub

Untuk mengaktifkan semua fitur GitHub automation:

```bash
# 1. Inisialisasi Git
cd /workspace/kernel-launcher
git init
git add .
git commit -m "Initial commit: Kernel App Launcher with GitHub integration"

# 2. Buat repository di GitHub (nama: kernel-launcher)

# 3. Connect dan push
git remote add origin https://github.com/YOUR_USERNAME/kernel-launcher.git
git branch -M main
git push -u origin main
```

Setelah push, GitHub Actions akan otomatis:
- ✅ Validate semua komponen sistem
- ✅ Build release package
- ✅ Generate dokumentasi SYSTEM_INFO.md
- ✅ Deploy ke environment production
- ✅ Create status report

Lihat [Panduan Lengkap GitHub](.github/GITHUB_SETUP_GUIDE.md) untuk detail!

## 📱 Akses dari Browser

1. **Buka browser** (Chrome, Firefox, Edge, Safari)
2. **Kunjungi**: `https://kernel-launcher.local:8443`
3. **Terima sertifikat** (klik "Advanced" → "Proceed to site")
4. **Tampilan aktif** dengan UI modern!

## 🔗 Akses dari Perangkat Lain

Untuk akses dari smartphone/tablet/komputer lain dalam jaringan:

### Opsi A: Gunakan IP Address
1. Cari IP komputer Anda:
   ```bash
   hostname -I
   ```
2. Akses dari perangkat lain:
   ```
   https://192.168.x.x:8443
   ```

### Opsi B: Setup DNS Router
1. Login ke router admin panel
2. Tambahkan DNS mapping:
   ```
   kernel-launcher.local → 192.168.x.x (IP komputer Anda)
   *.kernel-launcher.local → 192.168.x.x
   ```
3. Sekarang bisa akses dengan domain dari semua perangkat!

## 🔧 Konfigurasi Lanjutan

### Ganti Port
Edit `/workspace/kernel-launcher/scripts/https-server.py`:
```python
PORT = 443        # Port HTTPS standar
ALT_PORT = 8443   # Port alternatif
```

### Tambah Subdomain Baru
Edit `/etc/hosts`:
```bash
echo "127.0.0.1 newdomain.kernel-launcher.local" >> /etc/hosts
```

### Custom Halaman Web
Tambahkan file di `/workspace/kernel-launcher/www/`:
- `index.html` - Halaman utama
- `app.html` - Halaman aplikasi
- `api/` - Endpoint API

## 🔐 Keamanan

- ✅ HTTPS encryption aktif
- ✅ Self-signed certificate valid 365 hari
- ✅ Security headers terkonfigurasi
- ✅ CORS ready untuk API

## 🛠️ Troubleshooting

### Port sudah digunakan
```bash
# Cek port yang digunakan
lsof -i :8443

# Stop proses
kill -9 <PID>
```

### Sertifikat expired
```bash
# Regenerate sertifikat
/workspace/kernel-launcher/scripts/setup-complete.sh
```

### Tidak bisa akses dari perangkat lain
```bash
# Cek firewall
sudo ufw allow 8443/tcp

# Cek IP address
hostname -I
```

## 📊 Status Server

Cek status server:
```bash
ps aux | grep https-server
curl -k https://localhost:8443
```

Lihat log:
```bash
tail -f /workspace/kernel-launcher/logs/server.log
```

## 🎯 Use Cases

- **Development** - Testing aplikasi web lokal
- **Demo** - Presentasi aplikasi ke klien
- **Learning** - Belajar web development
- **Prototyping** - Rapid prototyping aplikasi
- **Network Sharing** - Berbagi aplikasi dalam LAN

---

**Dibuat dengan ❤️ untuk Kernel App Launcher System**

Server berjalan di: **https://kernel-launcher.local:8443**
