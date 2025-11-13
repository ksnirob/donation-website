# Jamia Islamia - Islamic Educational Institution Website

A modern, beautiful, and responsive website for Jamia Islamia Madrasa, designed to help connect with the community and receive support through donations.

## 🌟 Features

- **Modern & Beautiful UI**: Stunning gradient designs, glass morphism effects, and smooth animations
- **Fully Responsive**: Works perfectly on all devices - desktop, tablet, and mobile
- **4 Main Pages**:
  - **Home**: Hero section, statistics, features, and call-to-action
  - **About Us**: Mission, vision, values, and timeline
  - **Gallery**: Image grid with lightbox and category filtering
  - **Contact**: Contact form, location info, and social media links
- **Interactive Elements**: Hover effects, scroll animations, and smooth transitions
- **Beautiful Typography**: Google Fonts integration (Inter, Playfair Display, Amiri)
- **Optimized Images**: Next.js Image optimization for fast loading

## 🚀 Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe code
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library
- **Google Fonts** - Professional typography

## 📦 Installation

1. **Install dependencies**:
```bash
npm install
```

2. **Run the development server**:
```bash
npm run dev
```

3. **Open your browser**:
Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
├── app/
│   ├── about/           # About Us page
│   ├── gallery/         # Gallery page
│   ├── contact/         # Contact page
│   ├── layout.tsx       # Root layout with navigation
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── Navbar.tsx       # Navigation component
│   └── Footer.tsx       # Footer component
├── images/              # Image assets
└── public/              # Static files
```

## 🎨 Customization

### Colors
The color scheme uses teal and emerald gradients. You can customize colors in `tailwind.config.ts`:

```typescript
colors: {
  primary: { ... },
  teal: { ... },
}
```

### Content
Update text content directly in the page files:
- `app/page.tsx` - Home page content
- `app/about/page.tsx` - About page content
- `app/gallery/page.tsx` - Gallery images and categories
- `app/contact/page.tsx` - Contact information

### Images
Replace images in the `images/` folder with your own. Current images:
- `classroom-learning.jpg`
- `community-gathering.jpg`
- `mosque-interior.jpg`
- `students-with-teacher-1.jpg`
- `students-with-teacher-2.jpg`
- `students-building.jpg`
- `students-outdoor.jpg`
- `building-exterior.jpg`

## 🌐 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms
- **Netlify**: Connect your Git repository
- **AWS**: Use AWS Amplify or EC2
- **Digital Ocean**: Use App Platform

## 📝 Contact Form

The contact form currently simulates submission. To make it functional:

1. **Use a form service** like:
   - Formspree
   - EmailJS
   - Web3Forms

2. **Add backend API**:
   - Create API route in `app/api/contact/route.ts`
   - Use Nodemailer or SendGrid to send emails

## 🤝 Contributing

This is a custom website for Jamia Islamia. For modifications or improvements, please contact the administrators.

## 📄 License

Copyright © 2024 Jamia Islamia. All rights reserved.

## 💖 Support

To support Jamia Islamia's mission, please visit our Contact page and get in touch with us.

---

Built with ❤️ for education and community

