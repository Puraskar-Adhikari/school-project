# Shree Nawaratna Secondary School - Professional Website

A fully responsive, modern website for **Shree Nawaratna Secondary School**, Tamnagar-12, Butwal, Rupendehi, Nepal.

## 📋 Features

✅ **Responsive Design** - Works perfectly on phones, tablets, and desktops  
✅ **Professional Layout** - Modern, clean interface with intuitive navigation  
✅ **All Required Sections:**
- Home (with image slider & news ticker)
- About Us (mission, vision, values, principal's message)
- Academics (courses, departments, calendar)
- Admissions (application form, eligibility, fee structure)
- Faculty Directory (with staff photos and qualifications)
- Infrastructure & Facilities
- Notices & Events Calendar
- Photo Gallery
- Student Corner
- Alumni Registration
- Contact Information & Form
- Google Maps Integration

✅ **Interactive Features:**
- Auto-rotating image slider
- Mobile-responsive navigation menu
- Smooth scrolling
- Interactive forms (contact, admissions, alumni)
- Event calendar

✅ **Accessibility:**
- ARIA labels for screen readers
- Keyboard navigation support
- High contrast colors
- Print-friendly styles

✅ **SEO-Friendly:**
- Proper heading hierarchy
- Meta tags for description
- Semantic HTML structure

## 🚀 Quick Start

### Option 1: Open Directly in Browser
1. Navigate to the `c:\html` folder
2. Right-click on `structure.html` and select **"Open with"** → Choose your browser
3. Or simply double-click `structure.html` to open in default browser

### Option 2: Using Python Simple Server (for better experience)
```powershell
# Navigate to the folder
cd c:\html

# Start a simple HTTP server
python -m http.server 8000
```
Then open your browser and go to: `http://localhost:8000`

### Option 3: Using Node.js http-server
```powershell
# Install http-server globally (first time only)
npm install -g http-server

# Navigate to folder and start server
cd c:\html
http-server

# Open browser to shown URL (usually http://localhost:8080)
```

## 📁 File Structure

```
c:\html\
├── structure.html          # Main HTML file with all sections
├── style.css              # Professional styling and responsive design
└── README.md              # This file
```

## 🎨 Customization Guide

### Update School Information
Open `structure.html` and find these sections to customize:

1. **School Name & Location** - Line 12-14
   ```html
   <h1>Shree Nawaratna Secondary School</h1>
   <p class="motto">Learn • Lead • Serve</p>
   <p class="location">Tamnagar-12, Butwal, Rupendehi, Nepal</p>
   ```

2. **Contact Information** - Search for "Contact Information" section
   - Update phone number
   - Update email addresses
   - Update office hours

3. **Principal's Message** - Search for "Principal's Message"
   - Update principal's name and message

4. **Faculty** - Update faculty cards with real names and photos
   - Replace image URLs with actual staff photos
   - Update qualifications and departments

5. **Important Dates** - Update admission dates and events

### Replace Images
- Replace Unsplash URLs with your own school images
- Update faculty photos with real staff pictures
- Update gallery images with actual school photos

**Example:**
```html
<!-- Change this: -->
src="https://images.unsplash.com/photo-..."

<!-- To this: -->
src="path/to/your/image.jpg"
```

### Update Colors (Branding)
Open `style.css` and modify these CSS variables (top of file):

```css
:root {
  --primary-color: #2c5282;      /* Change blue */
  --secondary-color: #f6ad55;    /* Change orange */
  --accent-color: #ed8936;       /* Change accent */
  --text-dark: #1a202c;          /* Change text color */
}
```

## 📞 Contact Information to Update

1. **Phone Number:** Line ~1010 in HTML
   - Change: `+977-71-XXXXX` to actual number
   - Change: `+977-98XXXXXXXXX` to actual mobile

2. **Email Addresses:** Line ~1015
   - Change: `info@snsschool.edu.np`
   - Change: `principal@snsschool.edu.np`

3. **Google Maps Embed:** Line ~1073
   - Get embed code from Google Maps
   - Replace the iframe src with your school location

## ⚙️ Next Steps & Improvements

### Phase 1: Content (Immediate)
- [ ] Replace all Unsplash images with actual school photos
- [ ] Update staff directory with real faculty
- [ ] Update admission dates and fees
- [ ] Update contact information
- [ ] Add school logo

### Phase 2: Functionality (Backend Required)
- [ ] Connect forms to email service (Nodemailer, SendGrid, etc.)
- [ ] Add Student Portal login
- [ ] Database for notices, results, events
- [ ] Online payment gateway for admission fees
- [ ] Student results portal
- [ ] Alumni database

### Phase 3: Hosting & Domain
- [ ] Register domain name (snsschool.edu.np or similar)
- [ ] Get SSL certificate (HTTPS)
- [ ] Deploy to web hosting
- [ ] Set up email server
- [ ] Backup & security

### Phase 4: Advanced Features
- [ ] Add blog/news section
- [ ] Video tutorials & e-learning
- [ ] Admissions workflow automation
- [ ] SMS/Email notifications
- [ ] Mobile app
- [ ] Live chat support

## 🔧 Form Setup

Currently, forms show success alerts but don't send emails. To enable email functionality:

### Option A: Using Formspree.io (Easiest)
1. Go to https://formspree.io
2. Create account
3. Replace form `action` attributes:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Option B: Using Backend Service
Set up a Node.js/Python backend to handle form submissions.

### Option C: Contact Form Plugin
Use third-party form services like Netlify Forms, Basin, or Getform.

## 📱 Responsive Breakpoints

The site is optimized for:
- 📱 Mobile (320px - 480px)
- 📱 Small tablets (481px - 768px)
- 💻 Tablets (769px - 1024px)
- 🖥️ Desktops (1025px+)

## ♿ Accessibility Features

- ✅ Semantic HTML5 elements
- ✅ ARIA labels for navigation and forms
- ✅ Keyboard navigation support
- ✅ High contrast color scheme
- ✅ Alt text for all images
- ✅ Proper heading hierarchy
- ✅ Form labels properly associated
- ✅ Reduced motion support

## 🔐 Security Recommendations

1. Use HTTPS (SSL certificate) before going live
2. Validate all form inputs on server-side
3. Don't expose email addresses directly (use contact forms)
4. Keep software and plugins updated
5. Regular backups
6. Use strong passwords

## 📊 SEO Tips

1. Update meta description in `<head>`
2. Add keywords in meta tags
3. Add school schema markup (JSON-LD)
4. Submit to Google Search Console
5. Create XML sitemap
6. Add robots.txt
7. Optimize images (compress & lazy load)

## 🐛 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 📄 License

This template is created for Shree Nawaratna Secondary School. You're free to modify and use for this institution.

## 🤝 Support & Maintenance

For updates and improvements:
1. Keep backups of original files
2. Test changes locally before deploying
3. Monitor user feedback through contact forms
4. Update content regularly (notices, events, results)
5. Check links and images regularly

## 📞 Need Help?

If you need to:
- Add more pages
- Connect database
- Set up email
- Deploy to hosting
- Add e-commerce features
- Create mobile app

Consider hiring a professional web developer.

---

**Last Updated:** November 2025  
**Version:** 1.0  
**Created for:** Shree Nawaratna Secondary School, Tamnagar-12, Butwal, Rupendehi, Nepal
