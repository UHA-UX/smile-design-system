# GitHub Setup Guide

Your SMILE Design System repository is now ready to be published to GitHub! 🚀

## 📦 Repository Status

✅ Git initialized  
✅ Branch renamed to `main`  
✅ All files committed (44 files, 5,739 lines)  
✅ Ready to push to GitHub

## 🔑 Step 1: Create a GitHub Repository

### Option A: Using GitHub Web Interface (Recommended)

1. Go to [https://github.com/new](https://github.com/new)
2. Fill in the details:
   - **Repository name**: `smile-design-system` (or your preferred name)
   - **Description**: "SMILE Design System - A comprehensive React + TypeScript design system with Storybook"
   - **Visibility**: Choose Public or Private
   - **❌ DO NOT** initialize with README, .gitignore, or license (we already have these)
3. Click **Create repository**

### Option B: Using GitHub CLI

If you have GitHub CLI installed:

```bash
gh repo create smile-design-system --public --source=. --remote=origin
```

## 🚀 Step 2: Push to GitHub

After creating the repository on GitHub, you'll see a page with setup instructions. Use the **"push an existing repository"** section.

### Copy the commands from GitHub (they'll look like this):

```bash
cd "/Users/yuhakim/SMILE DS"
git remote add origin https://github.com/YOUR_USERNAME/smile-design-system.git
git push -u origin main
```

**OR** if you prefer SSH:

```bash
cd "/Users/yuhakim/SMILE DS"
git remote add origin git@github.com:YOUR_USERNAME/smile-design-system.git
git push -u origin main
```

### Quick Setup Commands

Replace `YOUR_USERNAME` and `REPO_NAME` with your actual values:

```bash
# Navigate to project directory
cd "/Users/yuhakim/SMILE DS"

# Add remote (HTTPS)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# OR add remote (SSH) - if you have SSH keys set up
git remote add origin git@github.com:YOUR_USERNAME/REPO_NAME.git

# Push to GitHub
git push -u origin main
```

## 📝 Step 3: Verify Upload

After pushing, visit your GitHub repository URL:
```
https://github.com/YOUR_USERNAME/REPO_NAME
```

You should see:
- ✅ All 44 files
- ✅ README.md displayed on the homepage
- ✅ Complete project structure
- ✅ Initial commit with description

## 🎨 Step 4: Deploy Storybook (Optional but Recommended)

Make your Storybook accessible to your team online:

### Option A: GitHub Pages

1. Build Storybook:
   ```bash
   npm run build-storybook
   ```

2. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

3. Add to `package.json` scripts:
   ```json
   "deploy-storybook": "gh-pages -d storybook-static"
   ```

4. Deploy:
   ```bash
   npm run deploy-storybook
   ```

5. Enable GitHub Pages in your repository settings:
   - Go to Settings → Pages
   - Source: Deploy from branch
   - Branch: `gh-pages` → `/root`
   - Save

Your Storybook will be available at:
```
https://YOUR_USERNAME.github.io/REPO_NAME/
```

### Option B: Chromatic (Professional Storybook Hosting)

1. Sign up at [https://www.chromatic.com/](https://www.chromatic.com/)
2. Connect your GitHub repository
3. Follow Chromatic's setup instructions

### Option C: Vercel/Netlify

Both platforms can automatically deploy Storybook:

**Vercel:**
1. Import your GitHub repository
2. Build command: `npm run build-storybook`
3. Output directory: `storybook-static`

**Netlify:**
1. Import your GitHub repository
2. Build command: `npm run build-storybook`
3. Publish directory: `storybook-static`

## 👥 Step 5: Share with Your Team

### Repository Access

**For Public Repositories:**
- Share the repository URL directly
- Team members can clone immediately

**For Private Repositories:**
1. Go to repository Settings → Collaborators
2. Click "Add people"
3. Enter team members' GitHub usernames or emails
4. Choose their permission level (Read, Write, or Admin)

### Share These Resources

Send your team:

1. **Repository URL**: `https://github.com/YOUR_USERNAME/REPO_NAME`
2. **Storybook URL**: (if deployed) `https://your-storybook-url.com`
3. **Quick Start Instructions**:
   ```bash
   # Clone the repository
   git clone https://github.com/YOUR_USERNAME/REPO_NAME.git
   cd REPO_NAME
   
   # Install dependencies
   npm install
   
   # Run Storybook
   npm run storybook
   ```

## 📚 Documentation Files Included

Your repository includes comprehensive documentation:

- **README.md** - Main project overview and usage guide
- **STORYBOOK_GUIDE.md** - Detailed Storybook setup and usage
- **GITHUB_SETUP.md** - This file (optional to commit)

## 🔐 Repository Settings (Recommended)

Once on GitHub, configure these settings:

### Branch Protection (Settings → Branches)
- Require pull request reviews before merging
- Require status checks to pass
- Protect the `main` branch

### Repository Topics (Main page, click ⚙️ next to About)
Add tags for discoverability:
- `design-system`
- `react`
- `typescript`
- `storybook`
- `ui-components`
- `stanford`

### About Section
Add a description and website URL (Storybook URL if deployed)

## 🔄 Future Updates

To push future changes:

```bash
# Make your changes
git add .
git commit -m "Description of changes"
git push origin main
```

## 📊 Repository Structure

```
smile-design-system/
├── .storybook/              # Storybook configuration
├── design-system/
│   ├── components/          # 17 components + stories
│   ├── tokens/              # Design tokens
│   └── index.ts             # Barrel exports
├── .gitignore
├── package.json
├── tsconfig.json
├── README.md
├── STORYBOOK_GUIDE.md
└── GITHUB_SETUP.md
```

## 🆘 Troubleshooting

### Authentication Issues

If you get authentication errors:

**HTTPS:**
- Use a Personal Access Token instead of password
- Generate at: Settings → Developer settings → Personal access tokens → Tokens (classic)
- Scopes needed: `repo`

**SSH:**
- Set up SSH keys: [GitHub SSH Guide](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)

### Remote Already Exists

If you get "remote origin already exists":
```bash
git remote remove origin
git remote add origin YOUR_GITHUB_URL
```

### Large Files Warning

If you get warnings about large files (unlikely here):
- Check `node_modules` is in `.gitignore` (it is)
- Never commit `node_modules` or build artifacts

## ✅ Success Checklist

- [ ] GitHub repository created
- [ ] Local repository pushed to GitHub
- [ ] README.md visible on GitHub homepage
- [ ] All 44 files uploaded successfully
- [ ] Team members added as collaborators (if private)
- [ ] Storybook deployed (optional)
- [ ] Team notified with repository URL
- [ ] Documentation reviewed

## 🎉 You're Done!

Your SMILE Design System is now on GitHub and ready to be shared with your engineering team!

### Next Steps for Your Team

1. **Clone the repository**
2. **Run `npm install`**
3. **Run `npm run storybook`**
4. **Start using components**: `import { Button, Card } from './design-system'`

---

**Questions?** Check the README.md and STORYBOOK_GUIDE.md for detailed usage instructions.

