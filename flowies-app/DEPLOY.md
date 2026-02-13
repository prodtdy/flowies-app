# 🚀 DEPLOYMENT GUIDE

## Step-by-Step: Deploy to Vercel (5 minutes)

### Step 1: Create Vercel Account
1. Go to [vercel.com/signup](https://vercel.com/signup)
2. Sign up with GitHub, GitLab, or Email (FREE)
3. Verify your email

### Step 2: Deploy Your App
1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Deploy" or "Add New Project"
3. Choose "Upload Files" or drag-and-drop
4. **Drag the entire `flowies-app` folder** into the upload area
5. Wait for upload to complete
6. Click "Deploy"

### Step 3: Wait 30-60 Seconds
- Vercel will build and deploy automatically
- You'll see a progress bar
- When done, you'll see: "Congratulations! Your project has been deployed."

### Step 4: Get Your URL
- Your app is now live!
- URL format: `https://flowies-[random].vercel.app`
- Example: `https://flowies-abc123.vercel.app`

### Step 5: Test Your Live Site
1. Click the URL
2. Test on mobile (important!)
3. Create a test bouquet
4. Share the link to yourself
5. Open the link in a new browser/device
6. Verify it works!

---

## ✅ Post-Deployment Checklist

- [ ] Site loads properly
- [ ] All 7 flowers visible
- [ ] Can select exactly 5 flowers
- [ ] Shuffle button works (cycles through 3 arrangements)
- [ ] Message input accepts text
- [ ] Word counter works (max 60 words)
- [ ] "DONE <3" buttons work through flow
- [ ] Link generation works
- [ ] Copy link button works
- [ ] Share buttons (WhatsApp, SMS, Email) work
- [ ] Recipient view loads when clicking link
- [ ] "OPEN GIFT <3" reveals bouquet
- [ ] Message displays correctly
- [ ] "MAKE YOUR OWN" button goes to homepage
- [ ] Footer link to Instagram works
- [ ] Mobile responsive (test on phone)
- [ ] Tablet responsive
- [ ] Desktop responsive

---

## 🎨 Custom Domain (Optional)

Want your own domain like `flowies.com`?

1. Buy domain from [Namecheap](https://namecheap.com), [GoDaddy](https://godaddy.com), etc.
2. In Vercel dashboard, go to your project
3. Click "Settings" → "Domains"
4. Click "Add"
5. Enter your domain
6. Follow DNS setup instructions
7. Wait 24-48 hours for DNS propagation
8. Done!

Cost: ~$10-15/year for domain (Vercel hosting is free)

---

## 🔧 Making Changes After Deployment

### Option 1: Vercel Dashboard
1. Go to your project in Vercel
2. Click "Deployments"
3. Click "Redeploy" to upload new files

### Option 2: Git Integration (Advanced)
1. Push your code to GitHub
2. Connect GitHub repo to Vercel
3. Auto-deploys on every push!

### Quick Changes:
**Change colors:**
- Edit `public/css/style.css`
- Change `:root` variables
- Re-upload to Vercel

**Add flowers:**
- Add PNG to `public/flowers/`
- Update HTML to include new flower option
- Re-upload to Vercel

---

## 📊 View Analytics

Vercel provides free analytics:

1. Go to your project dashboard
2. Click "Analytics" tab
3. See:
   - Page views
   - Unique visitors
   - Countries
   - Device types
   - Load times

---

## 🐛 Troubleshooting Deployment

**Problem:** Upload fails
- **Fix:** Make sure you're uploading the entire `flowies-app` folder, not individual files

**Problem:** Site shows 404
- **Fix:** Check that `index.html` is in the root of your upload

**Problem:** Flowers don't show
- **Fix:** Make sure `public/flowers/` folder with all 7 PNGs is included

**Problem:** Styles broken
- **Fix:** Check that `public/css/style.css` path is correct

**Problem:** JavaScript errors
- **Fix:** Open browser console (F12) to see error messages

**Problem:** Font not loading
- **Fix:** Check internet connection (VT323 loads from Google Fonts)

**Problem:** Links don't work across devices
- **Fix:** This is expected for MVP (uses localStorage). For production, you need a backend database.

---

## 🎯 Performance Optimization

Your site is already optimized, but for even better performance:

1. **Compress Images:**
   - Use [TinyPNG](https://tinypng.com) to compress flower PNGs
   - Can reduce file size by 50-70% with no visual loss

2. **Enable Caching:**
   - Already configured in `vercel.json`
   - Images cached for 1 year

3. **Add Favicon:**
   - Create 32x32px icon
   - Name it `favicon.ico`
   - Place in root folder

---

## 🔒 Security Notes

- No sensitive data stored
- All data in browser localStorage (user's device)
- No server-side processing
- No database (for MVP)
- Links use client-side IDs only

For production with backend:
- Use HTTPS (Vercel provides free SSL)
- Sanitize user inputs
- Add rate limiting
- Implement CORS properly
- Add data encryption

---

## 📱 Testing Checklist

Before sharing publicly:

**Desktop:**
- [ ] Chrome
- [ ] Firefox
- [ ] Safari
- [ ] Edge

**Mobile:**
- [ ] iPhone (Safari)
- [ ] Android (Chrome)
- [ ] iPad (Safari)

**Features:**
- [ ] Create bouquet
- [ ] Shuffle works
- [ ] Message within limit
- [ ] Link generation
- [ ] Share buttons
- [ ] Recipient view
- [ ] Responsive layout

---

## 🎉 You're Live!

Your Flowies app is now deployed and ready to share!

**Next Steps:**
1. Share your URL on social media
2. Send test bouquets to friends
3. Get feedback
4. Iterate and improve

**Your Live URL:**
`https://[your-project].vercel.app`

---

## 💬 Need Help?

- Vercel Docs: [vercel.com/docs](https://vercel.com/docs)
- Vercel Support: In dashboard, click "Help"
- Instagram: [@prod.tdy](https://instagram.com/prod.tdy)

---

**Good luck! 🚀🌸**
