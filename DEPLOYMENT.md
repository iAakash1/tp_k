# 🚀 Deployment Checklist

## Pre-Deployment Security Check ✅

### ❌ DO NOT COMMIT:
- [ ] Real Firebase private keys
- [ ] Backend API secrets
- [ ] Database passwords
- [ ] Third-party service secrets
- [ ] Personal access tokens

### ✅ SAFE TO COMMIT:
- [ ] `.env.example` (template file)
- [ ] Firebase public config (API key, project ID, etc.)
- [ ] Public API endpoints
- [ ] Build configurations
- [ ] Documentation

## GitHub Setup 📝

### 1. Repository Creation
```bash
# Initialize git repository
git init

# Add all files (sensitive files excluded by .gitignore)
git add .

# Initial commit
git commit -m "feat: initial commit - Student Career Advisor"

# Set main branch
git branch -M main

# Add remote (replace with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/student-career-advisor.git

# Push to GitHub
git push -u origin main
```

### 2. Repository Settings
- [ ] Make repository public (or private if preferred)
- [ ] Add description: "AI-powered student career advisor with personalized learning plans"
- [ ] Add topics: `react`, `vite`, `career-advisor`, `ai`, `education`, `antd`, `tailwind`
- [ ] Enable Issues and Discussions if desired

## Vercel Deployment 🌐

### 1. Project Setup
- [ ] Go to [vercel.com](https://vercel.com)
- [ ] Sign in with GitHub account
- [ ] Click "New Project"
- [ ] Import your GitHub repository

### 2. Build Configuration
```
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
Node.js Version: 18.x (recommended)
```

### 3. Environment Variables
Set these in Vercel dashboard (Settings → Environment Variables):

#### For Demo Mode (No Backend):
```
VITE_APP_NAME=Student Career Advisor
VITE_ENABLE_MOCKS=true
```

#### For Production (With Firebase):
```
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=yourproject.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=yourproject.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456
```

#### For Production (With Backend):
```
VITE_API_BASE_URL=https://your-backend-api.com
```

### 4. Deploy
- [ ] Click "Deploy" button
- [ ] Wait for build to complete (~2-3 minutes)
- [ ] Test the deployed application
- [ ] Set up custom domain (optional)

## Post-Deployment Testing 🧪

### Essential Tests:
- [ ] Landing page loads correctly
- [ ] Authentication works (demo mode)
- [ ] Questionnaire form functions
- [ ] Career suggestions display
- [ ] Plan generation works
- [ ] Plan detail view functional
- [ ] Mobile responsiveness
- [ ] All API fallbacks working

### Performance Checks:
- [ ] Page load speed < 3 seconds
- [ ] Lighthouse score > 90
- [ ] No console errors
- [ ] Images and assets loading

## Firebase Setup (Optional) 🔥

### If Using Real Authentication:
1. [ ] Create Firebase project
2. [ ] Enable Authentication
3. [ ] Enable Firestore Database
4. [ ] Configure security rules
5. [ ] Add environment variables to Vercel
6. [ ] Test authentication flow

### Security Rules Example:
```javascript
// Firestore Security Rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /plans/{planId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.userId;
    }
  }
}
```

## Monitoring & Analytics 📊

### Optional Integrations:
- [ ] Google Analytics
- [ ] Vercel Analytics
- [ ] Error tracking (Sentry)
- [ ] Performance monitoring

## Maintenance 🔧

### Regular Tasks:
- [ ] Update dependencies monthly
- [ ] Monitor deployment logs
- [ ] Review user feedback
- [ ] Update mock data as needed
- [ ] Security audit quarterly

## Quick Commands Reference 💻

```bash
# Local development
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to Vercel (after setup)
git add .
git commit -m "feat: new feature"
git push origin main  # Auto-deploys

# Emergency rollback
# Go to Vercel dashboard → Deployments → Previous deployment → Promote
```

## Environment URLs 🌍

- **Local**: http://localhost:3000
- **Vercel**: https://your-project.vercel.app
- **Custom Domain**: https://your-domain.com (after setup)

## Support & Resources 📚

- [Vercel Documentation](https://vercel.com/docs)
- [Firebase Documentation](https://firebase.google.com/docs)
- [React Documentation](https://react.dev)
- [Ant Design Components](https://ant.design/components/overview)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

✅ **Ready to deploy!** Follow this checklist step by step for a smooth deployment process.