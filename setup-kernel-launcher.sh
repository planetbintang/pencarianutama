#!/bin/bash
# Kernel App Launcher System - Setup Script
# Script untuk mengkonfigurasi sistem DNS, CNAME, dan Host Integration

set -e

echo "=========================================="
echo "Kernel App Launcher System Configuration"
echo "=========================================="

# Warna untuk output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Fungsi logging
log_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

log_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Cek apakah dijalankan sebagai root
check_root() {
    if [ "$EUID" -ne 0 ]; then
        log_warn "Script ini sebaiknya dijalankan sebagai root untuk konfigurasi sistem penuh"
    fi
}

# Buat direktori yang diperlukan
create_directories() {
    log_info "Membuat direktori sistem..."
    
    mkdir -p /etc/kernel-app-launcher
    mkdir -p /var/log/kernel-app-launcher
    mkdir -p /opt/apps
    mkdir -p /usr/local/lib/kernel-modules
    
    log_info "Direktori berhasil dibuat"
}

# Konfigurasi DNS Zone
setup_dns_zone() {
    log_info "Mengkonfigurasi DNS Zone..."
    
    ZONE_FILE="/workspace/dns-config.zone"
    
    if [ -f "$ZONE_FILE" ]; then
        log_info "File zone DNS ditemukan: $ZONE_FILE"
        
        # Untuk production, copy ke /etc/bind/ atau lokasi named server
        # cp "$ZONE_FILE" /etc/bind/kernel-app-launcher.local.zone
        
        log_info "DNS Zone configuration ready"
    else
        log_error "File zone DNS tidak ditemukan!"
        exit 1
    fi
}

# Konfigurasi Hosts File
setup_hosts() {
    log_info "Mengkonfigurasi file /etc/hosts..."
    
    # Backup hosts file existing
    if [ ! -f /etc/hosts.backup.kernel ]; then
        cp /etc/hosts /etc/hosts.backup.kernel 2>/dev/null || true
    fi
    
    # Tambahkan entri hosts jika belum ada
    HOSTS_TO_ADD=(
        "192.168.1.10 ns1.kernel-app-launcher.local ns1"
        "192.168.1.11 ns2.kernel-app-launcher.local ns2"
        "192.168.1.20 kernel.kernel-app-launcher.local kernel"
        "192.168.1.21 launcher.kernel-app-launcher.local launcher"
        "192.168.1.22 app-server.kernel-app-launcher.local app-server"
        "192.168.1.30 mail.kernel-app-launcher.local mail"
    )
    
    for host_entry in "${HOSTS_TO_ADD[@]}"; do
        if ! grep -q "$host_entry" /etc/hosts 2>/dev/null; then
            echo "$host_entry" >> /etc/hosts
            log_info "Ditambahkan: $host_entry"
        else
            log_warn "Sudah ada: $host_entry"
        fi
    done
    
    log_info "Hosts file configuration complete"
}

# Setup CNAME (simulasi untuk local development)
setup_cname_simulation() {
    log_info "Setup CNAME aliases (mode simulasi)..."
    
    # Catatan: CNAME sebenarnya harus dikonfigurasi di DNS server
    # Ini hanya untuk keperluan testing lokal
    
    CNAME_ALIASES=(
        "www.kernel-app-launcher.local:kernel.kernel-app-launcher.local"
        "api.kernel-app-launcher.local:launcher.kernel-app-launcher.local"
        "apps.kernel-app-launcher.local:app-server.kernel-app-launcher.local"
        "integration.kernel-app-launcher.local:launcher.kernel-app-launcher.local"
        "host.kernel-app-launcher.local:kernel.kernel-app-launcher.local"
    )
    
    echo ""
    log_info "CNAME Aliases yang dikonfigurasi:"
    for alias in "${CNAME_ALIASES[@]}"; do
        echo "  ${alias%%:*} -> ${alias##*:}"
    done
    
    log_info "Untuk produksi, konfigurasikan CNAME di DNS server Anda"
}

# Verifikasi konfigurasi
verify_configuration() {
    log_info "Memverifikasi konfigurasi..."
    
    echo ""
    echo "=== Verifikasi DNS Zone ==="
    if [ -f "/workspace/dns-config.zone" ]; then
        echo "✓ DNS zone file exists"
        grep -c "CNAME" /workspace/dns-config.zone | xargs -I {} echo "✓ {} CNAME records found"
    else
        echo "✗ DNS zone file missing"
    fi
    
    echo ""
    echo "=== Verifikasi Hosts ==="
    grep "kernel-app-launcher" /etc/hosts | head -5 || echo "No entries yet"
    
    echo ""
    echo "=== Verifikasi Direktori ==="
    for dir in /etc/kernel-app-launcher /var/log/kernel-app-launcher /opt/apps; do
        if [ -d "$dir" ]; then
            echo "✓ $dir exists"
        else
            echo "✗ $dir missing"
        fi
    done
}

# Tampilkan informasi sistem
show_system_info() {
    echo ""
    echo "=========================================="
    echo "System Configuration Summary"
    echo "=========================================="
    echo "Domain: kernel-app-launcher.local"
    echo "DNS Zone: /workspace/dns-config.zone"
    echo "Config File: /workspace/kernel-app-launcher.conf"
    echo ""
    echo "CNAME Records:"
    echo "  • www → kernel.kernel-app-launcher.local"
    echo "  • api → launcher.kernel-app-launcher.local"
    echo "  • apps → app-server.kernel-app-launcher.local"
    echo "  • integration → launcher.kernel-app-launcher.local"
    echo "  • host → kernel.kernel-app-launcher.local"
    echo ""
    echo "A Records:"
    echo "  • kernel → 192.168.1.20"
    echo "  • launcher → 192.168.1.21"
    echo "  • app-server → 192.168.1.22"
    echo ""
}

# Main execution
main() {
    check_root
    create_directories
    setup_dns_zone
    setup_hosts
    setup_cname_simulation
    verify_configuration
    show_system_info
    
    echo ""
    log_info "Konfigurasi Kernel App Launcher System selesai!"
    echo ""
}

# Jalankan main function
main "$@"
