# ⚡ Quick Setup - Jamia Islamia Website

## 🚀 Just 2 Steps to Get Started!

### Step 1: Install Packages
Open your terminal and run:
```bash
npm install
```
Wait for it to complete (takes 1-2 minutes).

### Step 2: Start the Website
```bash
npm run dev
```

### Step 3: View in Browser
Open: **http://localhost:3000**

**That's it! Your website is now running! 🎉**

---

## ✅ What's Fixed

✓ Proper container with 90% max-width on all pages
✓ No horizontal scrolling (overflow fixed)
✓ Loading states for smooth page transitions
✓ Responsive design for all devices
✓ All pages properly structured

---

## 📱 Pages You Have

1. **/** - Home page
2. **/about** - About Us
3. **/gallery** - Gallery  
4. **/contact** - Contact form

---

## 🎨 Quick Customization

### Update Contact Info
Edit these files:
- `components/Footer.tsx` - Lines 77-87
- `app/contact/page.tsx` - Lines 73-90

### Change Colors
Edit `tailwind.config.ts` - Lines 12-30

### Update Text
All pages are in the `app` folder:
- `app/page.tsx` - Home page
- `app/about/page.tsx` - About page
- `app/gallery/page.tsx` - Gallery
- `app/contact/page.tsx` - Contact page

---

## 🌐 Deploy (Free & Easy)

### Option 1: Vercel
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import" → Select your repo → Deploy ✨

### Option 2: Netlify
1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. "New site from Git" → Deploy ✨

---

## ❓ Troubleshooting

**Problem: Content not showing**
- Make sure you ran `npm install` first
- Then run `npm run dev`
- Wait for "Ready" message in terminal
- Open http://localhost:3000

**Problem: Errors in terminal**
- Delete `node_modules` folder
- Delete `package-lock.json` file
- Run `npm install` again

**Problem: Images not loading**
- Check images are in `public/images/` folder
- Image names should match exactly (check for typos)

---

## 💡 Pro Tips

1. **Always run `npm run dev` to test locally first**
2. **Use `npm run build` before deploying to check for errors**
3. **Keep backup of your original images**
4. **Test on mobile devices too**

---

Need more help? Check **README.md** for detailed documentation.

**Happy building! 🚀**

