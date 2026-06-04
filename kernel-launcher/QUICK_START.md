# 🚀 Quick Start Guide - Kernel App Launcher

## ⚡ 3 Menit Setup & Running!

### Step 1: Clone atau Download
```bash
cd /workspace/kernel-launcher
```

### Step 2: Run Setup (Otomatis!)
```bash
sudo ./scripts/setup-complete.sh
```

### Step 3: Start Server
```bash
./scripts/start-server.sh
```

### Step 4: Buka Browser
Kunjungi: **https://localhost:8443**

---

## 📤 Publish ke GitHub (Opsional)

Ingin fitur CI/CD otomatis? Publish ke GitHub!

```bash
# Inisialisasi
git init
git add .
git commit -m "🚀 Initial commit"

# Buat repo di github.com, lalu:
git remote add origin https://github.com/YOUR_USERNAME/kernel-launcher.git
git branch -M main
git push -u origin main
```

### ✨ Yang Otomatis Aktif di GitHub:

| Fitur | Deskripsi |
|-------|-----------|
| 🔍 Auto-Validation | Setiap push divalidasi semua komponen |
| 🏗️ Auto-Build | Release package dibuat otomatis |
| 📝 Auto-Docs | SYSTEM_INFO.md digenerate |
| 🚀 Auto-Deploy | Deploy checklist & status report |
| 📋 Issue Templates | Form bug report & feature request |
| 🔀 PR Template | Structured pull request process |

---

## 🎯 Akses URLs

| Domain | URL |
|--------|-----|
| Main | https://localhost:8443 |
| WWW | https://www.localhost:8443 |
| Dashboard | https://dashboard.localhost:8443 |
| API | https://api.localhost:8443 |

---

## ❓ Troubleshooting Cepat

**Port sudah digunakan?**
```bash
killall -9 python3
./scripts/start-server.sh
```

**Sertifikat error?**
```bash
sudo ./scripts/setup-complete.sh
```

**Tidak bisa akses?**
```bash
curl -k https://localhost:8443
```

---

**Selamat! Sistem Anda siap digunakan! 🎉**

Server berjalan di: **https://localhost:8443**
