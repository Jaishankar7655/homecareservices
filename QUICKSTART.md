# Quick Start Guide

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   - Navigate to the URL shown in terminal (usually `http://localhost:5173`)

## 📁 Project Structure

```
homecare/
├── src/
│   ├── components/
│   │   ├── AnnouncementBar.jsx      # Top announcement banner
│   │   ├── Navbar.jsx                # Sticky navigation
│   │   ├── Hero.jsx                  # Hero section with stats
│   │   ├── Services.jsx              # 8 service cards
│   │   ├── HowItWorks.jsx            # 4-step process
│   │   ├── WhyChooseUs.jsx           # 12 feature cards
│   │   ├── Cities.jsx                # Cities listing
│   │   ├── Pricing.jsx               # Pricing plans
│   │   ├── Testimonials.jsx          # Customer reviews carousel
│   │   ├── Gallery.jsx               # Image gallery with lightbox
│   │   ├── FAQ.jsx                   # FAQ accordion
│   │   ├── Contact.jsx               # Contact form & info
│   │   ├── Footer.jsx                # Footer with links
│   │   └── FloatingButtons.jsx       # WhatsApp, Call, Back to Top
│   ├── App.jsx                       # Main app component
│   ├── main.jsx                      # Entry point
│   └── index.css                     # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## ✨ Key Features Implemented

- ✅ Fully responsive (mobile-first design)
- ✅ Smooth scroll animations
- ✅ Sticky navigation with mobile menu
- ✅ Animated statistics counter
- ✅ Auto-playing testimonial carousel
- ✅ Interactive FAQ accordion
- ✅ Contact form with validation
- ✅ Image gallery with lightbox
- ✅ Floating action buttons
- ✅ All sections as specified

## 🎨 Customization

Update these files to customize:

- **Contact Info**: `src/components/Contact.jsx`
- **Phone/WhatsApp**: Search for `+91-9876543210` and replace
- **Services**: `src/components/Services.jsx`
- **Cities**: `src/components/Cities.jsx`
- **Pricing**: `src/components/Pricing.jsx`
- **Testimonials**: `src/components/Testimonials.jsx`

## 🐛 Troubleshooting

**Issue**: Images not loading
- **Solution**: Images are from Unsplash API and should load automatically. Check internet connection.

**Issue**: Animations not working
- **Solution**: Scroll animations use IntersectionObserver. Try scrolling down to trigger them.

**Issue**: Form submission
- **Solution**: Form submission is currently simulated. Connect to your backend API.

## 📝 Next Steps

1. Update contact information
2. Connect contact form to backend
3. Add your actual service images
4. Update social media links
5. Deploy to production

Happy coding! 🎉

