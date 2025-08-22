# 🚀 Quick Start Guide

## ⚡ Get Started in 5 Minutes

### 1. Prerequisites
- Node.js (v16+) ✅
- MongoDB running ✅
- Git ✅

### 2. Start the Application
```bash
# Make sure you're in the project directory
cd retro-website-hub

# Start both servers with one command
./start.sh
```

### 3. Access the Application
- �� **Frontend**: http://localhost:3000
- 🔧 **Backend API**: http://localhost:5000
- 📊 **MongoDB**: mongodb://localhost:27017/retro-website-hub

### 4. Create Your First Account
1. Go to http://localhost:3000
2. Click "Sign Up"
3. Fill in your details
4. Start sharing websites!

## 🎯 What You Can Do

### For Creators
- ✅ Create an account
- ✅ Submit your website with images and description
- ✅ Add SEO metadata for better discoverability
- ✅ Track views, likes, and engagement

### For Discoverers
- ✅ Browse websites by category
- ✅ Search for specific types of websites
- ✅ Like and comment on submissions
- ✅ Rate websites and provide feedback

## 🔧 Troubleshooting

### MongoDB Issues
```bash
# Start MongoDB
brew services start mongodb-community

# Check status
brew services list | grep mongodb
```

### Port Conflicts
If ports 3000 or 5000 are in use:
```bash
# Kill processes using these ports
lsof -ti:3000 | xargs kill -9
lsof -ti:5000 | xargs kill -9
```

### Dependencies Issues
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

cd client
rm -rf node_modules package-lock.json
npm install
```

## 📱 Features Overview

- 🎨 **Retro Design**: Neon colors, grid patterns, retro fonts
- 🔐 **User Authentication**: Secure login/registration
- 🌐 **Website Submission**: Easy form with image uploads
- �� **Discovery**: Search, filter, and browse websites
- 💬 **Community**: Like, comment, and rate websites
- 📊 **Analytics**: Track performance and engagement
- 🚀 **SEO Optimized**: Built-in SEO features

## 🎉 Ready to Go!

Your retro-style website sharing platform is now running! 

**Next Steps:**
1. Explore the interface
2. Create your first account
3. Submit a website
4. Invite friends to join

---

*Need help? Check the main README.md for detailed documentation.*
