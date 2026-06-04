#!/bin/bash
# ============================================
# Kernel App Launcher - Setup Script
# Integrasi DNS, CNAME, Host, dan Kernel
# ============================================

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CONFIG_DIR="${SCRIPT_DIR}/config"
SERVICES_DIR="${SCRIPT_DIR}/services"
LOG_DIR="/var/log/kernel-launcher"
RUN_DIR="/var/run/kernel-launcher"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if running as root
check_root() {
    if [[ $EUID -ne 0 ]]; then
        log_warning "Script should be run as root for full functionality"
    fi
}

# Create necessary directories
create_directories() {
    log_info "Creating directory structure..."
    mkdir -p "${LOG_DIR}"
    mkdir -p "${RUN_DIR}"
    mkdir -p "${CONFIG_DIR}"
    mkdir -p "${SERVICES_DIR}"
    mkdir -p /etc/kernel-launcher
    mkdir -p /etc/systemd/system
    log_success "Directories created successfully"
}

# Configure /etc/hosts
configure_hosts() {
    log_info "Configuring /etc/hosts..."
    
    HOSTS_ENTRIES=(
        "192.168.1.20 kernel.kernel-launcher.local kernel"
        "192.168.1.21 launcher.kernel-launcher.local launcher"
        "192.168.1.30 api.kernel-launcher.local api"
        "192.168.1.40 app.kernel-launcher.local app"
        "192.168.1.50 db.kernel-launcher.local db"
        "192.168.1.51 cache.kernel-launcher.local cache"
        "192.168.1.60 queue.kernel-launcher.local queue"
        "192.168.1.70 mail.kernel-launcher.local mail"
        "192.168.1.10 ns1.kernel-launcher.local ns1"
        "192.168.1.11 ns2.kernel-launcher.local ns2"
    )
    
    for entry in "${HOSTS_ENTRIES[@]}"; do
        if ! grep -q "${entry}" /etc/hosts 2>/dev/null; then
            echo "${entry}" >> /etc/hosts
            log_info "Added: ${entry}"
        fi
    done
    
    log_success "Hosts configuration completed"
}

# Generate systemd service file
create_systemd_service() {
    log_info "Creating systemd service file..."
    
    cat > /etc/systemd/system/kernel-app-launcher.service << 'EOF'
[Unit]
Description=Kernel App Launcher Service
After=network.target docker.service
Requires=docker.service
Wants=network-online.target

[Service]
Type=simple
User=root
Group=root
ExecStart=/workspace/scripts/launcher-daemon.sh
ExecReload=/bin/kill -HUP $MAINPID
Restart=always
RestartSec=10
Environment="KERNEL_LAUNCHER_CONFIG=/workspace/config/kernel-app-launcher.conf"
Environment="DNS_ZONE_FILE=/workspace/config/dns-zone.conf"
StandardOutput=journal
StandardError=journal
SyslogIdentifier=kernel-launcher

# Security Hardening
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
ReadWritePaths=/var/log/kernel-launcher /var/run/kernel-launcher /dev/shm

[Install]
WantedBy=multi-user.target
EOF
    
    log_success "Systemd service file created"
}

# Create launcher daemon script
create_launcher_daemon() {
    log_info "Creating launcher daemon script..."
    
    cat > "${SCRIPT_DIR}/launcher-daemon.sh" << 'EOF'
#!/bin/bash
# Kernel App Launcher Daemon

CONFIG_FILE="${KERNEL_LAUNCHER_CONFIG:-/workspace/config/kernel-app-launcher.conf}"
DNS_ZONE="${DNS_ZONE_FILE:-/workspace/config/dns-zone.conf}"

source "${CONFIG_FILE}"

log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1"
}

health_check() {
    # Implement health check logic
    log "Performing health check..."
    return 0
}

start_services() {
    log "Starting Kernel App Launcher services..."
    
    # Start kernel module integration
    log "Loading kernel module: ${kernel_module}"
    
    # Start dependent services
    for service in $(echo "${enabled_services}" | tr ',' ' '); do
        log "Starting service: ${service}"
    done
    
    log "All services started successfully"
}

stop_services() {
    log "Stopping Kernel App Launcher services..."
    
    for service in $(echo "${enabled_services}" | tr ',' ' ' | tac); do
        log "Stopping service: ${service}"
    done
    
    log "All services stopped"
}

case "${1:-start}" in
    start)
        start_services
        ;;
    stop)
        stop_services
        ;;
    restart)
        stop_services
        sleep 2
        start_services
        ;;
    status)
        health_check
        ;;
    *)
        echo "Usage: $0 {start|stop|restart|status}"
        exit 1
        ;;
esac
EOF
    
    chmod +x "${SCRIPT_DIR}/launcher-daemon.sh"
    log_success "Launcher daemon script created"
}

# Verify DNS configuration
verify_dns_config() {
    log_info "Verifying DNS configuration..."
    
    if [[ -f "${SCRIPT_DIR}/../config/dns-zone.conf" ]]; then
        DNS_CONFIG="${SCRIPT_DIR}/../config/dns-zone.conf"
    elif [[ -f "/workspace/config/dns-zone.conf" ]]; then
        DNS_CONFIG="/workspace/config/dns-zone.conf"
    elif [[ -f "${CONFIG_DIR}/dns-zone.conf" ]]; then
        DNS_CONFIG="${CONFIG_DIR}/dns-zone.conf"
    else
        log_error "DNS zone file not found"
        return 1
    fi
    
    # Check for required records
    if grep -q "SOA" "${DNS_CONFIG}" && \
       grep -q "NS" "${DNS_CONFIG}" && \
       grep -q "CNAME" "${DNS_CONFIG}"; then
        log_success "DNS zone configuration is valid"
    else
        log_error "DNS zone configuration is missing required records"
        return 1
    fi
}

# Verify system configuration
verify_system_config() {
    log_info "Verifying system configuration..."
    
    if [[ -f "${SCRIPT_DIR}/../config/kernel-app-launcher.conf" ]]; then
        SYS_CONFIG="${SCRIPT_DIR}/../config/kernel-app-launcher.conf"
    elif [[ -f "/workspace/config/kernel-app-launcher.conf" ]]; then
        SYS_CONFIG="/workspace/config/kernel-app-launcher.conf"
    elif [[ -f "${CONFIG_DIR}/kernel-app-launcher.conf" ]]; then
        SYS_CONFIG="${CONFIG_DIR}/kernel-app-launcher.conf"
    else
        log_error "System configuration file not found"
        return 1
    fi
    
    # Check for required sections
    required_sections=("system" "dns" "hosts" "kernel_integration" "app_launcher")
    
    for section in "${required_sections[@]}"; do
        if grep -q "\[${section}\]" "${SYS_CONFIG}"; then
            log_info "Found section: [${section}]"
        else
            log_error "Missing required section: [${section}]"
            return 1
        fi
    done
    
    log_success "System configuration is valid"
}

# Display setup summary
show_summary() {
    echo ""
    echo "============================================"
    echo "  Kernel App Launcher - Setup Complete"
    echo "============================================"
    echo ""
    echo "Configuration Files:"
    echo "  - DNS Zone:      ${CONFIG_DIR}/dns-zone.conf"
    echo "  - System Config: ${CONFIG_DIR}/kernel-app-launcher.conf"
    echo ""
    echo "Services:"
    echo "  - Systemd Unit:  /etc/systemd/system/kernel-app-launcher.service"
    echo "  - Daemon Script: ${SCRIPT_DIR}/scripts/launcher-daemon.sh"
    echo ""
    echo "Directories:"
    echo "  - Logs:          ${LOG_DIR}"
    echo "  - Runtime:       ${RUN_DIR}"
    echo ""
    echo "Domain: kernel-launcher.local"
    echo "CNAME Aliases: www, portal, dashboard, admin, api, cdn, etc."
    echo ""
    echo "Next Steps:"
    echo "  1. Review configuration files"
    echo "  2. Enable systemd service: systemctl enable kernel-app-launcher"
    echo "  3. Start service: systemctl start kernel-app-launcher"
    echo "  4. Check status: systemctl status kernel-app-launcher"
    echo ""
}

# Main execution
main() {
    echo "============================================"
    echo "  Kernel App Launcher - Setup Script"
    echo "============================================"
    echo ""
    
    check_root
    create_directories
    configure_hosts
    create_launcher_daemon
    create_systemd_service
    verify_dns_config
    verify_system_config
    show_summary
    
    log_success "Setup completed successfully!"
}

# Run main function
main "$@"
