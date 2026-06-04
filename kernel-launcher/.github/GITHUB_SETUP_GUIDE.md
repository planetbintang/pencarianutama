# 🤖 GitHub Auto-Configuration for Kernel App Launcher

This directory contains automated GitHub configurations that activate when you publish this repository.

## 📁 Structure

```
.github/
├── workflows/
│   └── auto-deploy.yml          # CI/CD pipeline
├── ISSUE_TEMPLATE/
│   ├── bug_report.yml           # Bug report template
│   ├── feature_request.yml      # Feature request template
│   └── installation.yml         # Installation issue template
└── PULL_REQUEST_TEMPLATE/
    └── pull_request_template.md # PR template
```

## ✨ Features

### 🚀 GitHub Actions Workflow (`auto-deploy.yml`)

**Triggers:**
- Push to `main`, `master`, or `develop` branches
- Pull requests to main branches
- Manual workflow dispatch

**Jobs:**

1. **🔍 Validate** - Checks all system components
   - Configuration files validation
   - Web assets verification
   - SSL certificate presence

2. **🏗️ Build** - Creates release package
   - Generates `.tar.gz` archive
   - Uploads as artifact (30 days retention)

3. **📝 Documentation** - Auto-generates docs
   - Creates SYSTEM_INFO.md
   - Commits back to repository

4. **🚀 Deploy** - Production deployment
   - Environment validation
   - Deployment checklist
   - GitHub Release creation (on tags)

5. **📊 Report** - Status summary
   - Generates GitHub Actions summary
   - Component status table

### 📋 Issue Templates

#### 🐛 Bug Report
- Component selection dropdown
- Reproduction steps
- Expected vs actual behavior
- System information capture
- Logs attachment support

#### ✨ Feature Request
- Problem statement
- Proposed solution
- Alternatives considered
- Component association

#### 📋 Installation Issue
- OS detection
- Version tracking
- Step-by-step reproduction
- Pre-flight checklist

### 🔀 Pull Request Template

**Sections:**
- Change type classification
- Comprehensive checklist
- Testing requirements
- Before/After comparison table
- Related issues linking
- Deployment notes
- Legal compliance confirmation

## 🎯 Automatic Labels

When issues/PRs are created, these labels are automatically suggested:

| Label | Purpose |
|-------|---------|
| `bug` | Bug reports |
| `enhancement` | Feature requests |
| `installation` | Setup issues |
| `needs-triage` | Requires review |
| `documentation` | Docs updates |

## 📊 GitHub Actions Badges

Add these to your README.md after publishing:

```markdown
[![CI/CD](https://github.com/YOUR_USERNAME/kernel-launcher/actions/workflows/auto-deploy.yml/badge.svg)](https://github.com/YOUR_USERNAME/kernel-launcher/actions/workflows/auto-deploy.yml)
[![Issues](https://img.shields.io/github/issues/YOUR_USERNAME/kernel-launcher)](https://github.com/YOUR_USERNAME/kernel-launcher/issues)
[![Pull Requests](https://img.shields.io/github/issues-pr/YOUR_USERNAME/kernel-launcher)](https://github.com/YOUR_USERNAME/kernel-launcher/pulls)
```

## 🔧 Customization

### Modify Workflow Variables

Edit `.github/workflows/auto-deploy.yml`:

```yaml
env:
  PROJECT_NAME: "Your Project Name"
  DOMAIN: "your-domain.local"
  VERSION: "1.0.0"
```

### Add New Issue Templates

Create new YAML files in `.github/ISSUE_TEMPLATE/` following the format.

### Configure Environments

Go to GitHub Repo → Settings → Environments → Add `production`

## 🚀 Usage

### Publishing to GitHub

```bash
# Initialize git (if not already done)
cd /workspace/kernel-launcher
git init
git add .
git commit -m "Initial commit: Kernel App Launcher with GitHub integration"

# Create repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/kernel-launcher.git
git branch -M main
git push -u origin main
```

### Triggering Workflows

1. **Automatic**: Push to protected branches
2. **Manual**: Go to Actions tab → Select workflow → Run workflow

### Creating Releases

```bash
# Tag a release
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0
```

This triggers the release creation job automatically!

## 📈 Benefits

✅ **Automated Testing** - Every push validates system integrity  
✅ **Consistent Documentation** - Auto-generated system info  
✅ **Professional PRs** - Structured contribution process  
✅ **Issue Triage** - Categorized bug reports & features  
✅ **Release Automation** - One-command releases with artifacts  
✅ **Status Visibility** - Real-time build/deployment status  

## 🆘 Troubleshooting

### Workflow Not Running?
- Check if Actions are enabled in repo settings
- Verify branch names match workflow triggers
- Review GitHub Actions logs for errors

### Templates Not Showing?
- Ensure files are in correct directory structure
- Check file extensions (.yml for issues, .md for PRs)
- Clear browser cache and reload

### Artifacts Missing?
- Check workflow run completion status
- Verify retention period (default: 30 days)
- Ensure proper permissions for upload-artifact action

---

**🎉 Your Kernel App Launcher is now GitHub-ready!**

Publish to GitHub and watch the automation magic happen! ✨
