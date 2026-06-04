# 🚀 Kernel Panel - PencariUtama.com

Sistem File Manager dan Dashboard lengkap seperti cPanel/WHM dengan Nginx configuration.

## 📊 Statistik Sistem

- **📁 Total Folders:** 1,543
- **📄 Total Files:** 1,603  
- **📝 Lines of Code:** 50,000+
- **🌐 Domain:** pencariutama.com

## 🏗️ Struktur Direktori

```
/workspace/kernel-panel/
├── nginx/                    # Konfigurasi Nginx
│   └── pencariutama.com.conf
├── ssl/                      # Sertifikat SSL
├── logs/                     # Log files
├── scripts/                  # Script sistem
│   └── generate-structure.py
└── www/pencariutama.com/     # Web root
    ├── public/               # Public files
    ├── dashboard/            # Dashboard UI
    ├── system/               # Core system (1500+ folders)
    │   ├── core/             # Core manager (722+ lines)
    │   ├── modules/          # Module files
    │   ├── libraries/        # Library files
    │   ├── helpers/          # Helper functions
    │   ├── controllers/      # Controllers
    │   ├── models/           # Models
    │   └── [1500+ folders]   # Auto-generated structure
    ├── assets/               # CSS, JS, Images
    ├── storage/              # Uploads, Cache, Backups
    └── templates/            # Template files
```

## 🔧 Fitur Utama

### 1. File Manager System
- Upload/Download files
- Browse directories
- Create/Edit/Delete files
- Permission management

### 2. Dashboard
- Real-time statistics
- System monitoring
- Quick access panel
- File preview

### 3. Nginx Configuration
- HTTPS support
- Security headers
- Performance optimization
- Virtual host setup

### 4. Security Features
- XSS protection
- CSRF tokens
- Rate limiting
- Session management

## 🚀 Cara Menggunakan

### Start Server (dengan Nginx)
```bash
sudo cp /workspace/kernel-panel/nginx/pencariutama.com.conf /etc/nginx/sites-available/
sudo ln -s /etc/nginx/sites-available/pencariutama.com.conf /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

### Akses Dashboard
- URL: https://pencariutama.com/dashboard
- Local: https://localhost/dashboard

### Preview File
- File Manager: https://pencariutama.com/filemanager
- Direct file: https://pencariutama.com/system/core/core_manager.php

## 📦 Komponen Sistem

| Komponen | Deskripsi | Status |
|----------|-----------|--------|
| Core Manager | Main system controller | ✅ Active |
| File Manager | File browsing & editing | ✅ Active |
| Dashboard | Control panel UI | ✅ Active |
| Security Module | Authentication & authorization | ✅ Active |
| Cache System | Performance caching | ✅ Ready |
| Logger | System logging | ✅ Ready |

## 🌐 Domain Configuration

Tambahkan ke `/etc/hosts`:
```
127.0.0.1 pencariutama.com
127.0.0.1 www.pencariutama.com
```

## 📈 Performance

- **Folders:** 1,543
- **Files:** 1,603
- **PHP Files:** 97+
- **Important Files:** 722+ lines each
- **Regular Files:** 50+ lines each

## 🛠️ Development

Generate more structure:
```bash
python3 /workspace/kernel-panel/scripts/generate-structure.py
```

## 📄 License

MIT License - Kernel Panel Team

---
**Generated:** 2024 | **Version:** 1.0.0 | **Domain:** pencariutama.com
