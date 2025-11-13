# 🚀 Quick Start Guide - Jamia Islamia Website

Welcome! Follow these simple steps to get your website running.

## Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages (Next.js, React, Tailwind CSS, etc.)

## Step 2: Start the Development Server

After installation completes, run:

```bash
npm run dev
```

## Step 3: View Your Website

Open your browser and navigate to:
```
http://localhost:3000
```

You should see your beautiful Jamia Islamia website! 🎉

## 📱 Pages Available

- **Home** - `/` - Landing page with hero section and features
- **About Us** - `/about` - Mission, vision, and history
- **Gallery** - `/gallery` - Photo gallery with lightbox
- **Contact** - `/contact` - Contact form and information

## 🎨 Customization Tips

### 1. Update Contact Information

Edit `components/Footer.tsx` and `app/contact/page.tsx` to update:
- Address
- Phone numbers
- Email addresses
- Social media links

### 2. Change Colors

Edit `tailwind.config.ts` to modify the color scheme.

### 3. Update Content

Edit these files to change text:
- `app/page.tsx` - Home page
- `app/about/page.tsx` - About page
- `app/gallery/page.tsx` - Gallery
- `app/contact/page.tsx` - Contact page

### 4. Add More Images

1. Add images to `public/images/` folder
2. Reference them in gallery: `/images/your-image.jpg`
3. Update gallery array in `app/gallery/page.tsx`

## 🔧 Common Commands

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Check for code issues
npm run lint
```

## 📦 What's Included

✅ 4 fully responsive pages
✅ Modern UI with animations
✅ Image gallery with lightbox
✅ Contact form (frontend only)
✅ Mobile-friendly navigation
✅ Google Fonts integration
✅ SEO optimized

## 🌐 Deploy Your Website

### Deploy to Vercel (Recommended - Free)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Click "Deploy" - Done! ✨

### Deploy to Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Deploy!

## 💡 Need Help?

If you encounter any issues:

1. Make sure Node.js (v18+) is installed
2. Delete `node_modules` folder and run `npm install` again
3. Clear your browser cache
4. Check that all images are in `public/images/` folder

## 📝 Making the Contact Form Work

Currently, the form shows a success message but doesn't send emails. To make it functional:

**Option 1: Use Formspree (Easiest)**
1. Sign up at [formspree.io](https://formspree.io)
2. Get your form endpoint
3. Update the form action in `app/contact/page.tsx`

**Option 2: Use EmailJS**
1. Sign up at [emailjs.com](https://emailjs.com)
2. Follow their React integration guide
3. Update the contact form handler

**Option 3: Create API Route**
1. Create `app/api/contact/route.ts`
2. Use Nodemailer or SendGrid
3. Update form to call your API

---

## 🎉 You're All Set!

Your Jamia Islamia website is ready to go. Enjoy and may it serve its purpose well!

If you need any modifications or have questions, feel free to reach out.

**Built with ❤️ for education and community**

