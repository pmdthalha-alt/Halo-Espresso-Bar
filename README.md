![alt text](image.png)# Halo Espresso Bar - Official Website

A modern, responsive website for a popular local café known for its high-quality coffee, cozy atmosphere, and welcoming environment for students and young professionals.

## 🌟 Features

### Design
- **Modern & Minimalist**: Clean layout with warm, cozy café aesthetics
- **Fully Responsive**: Works seamlessly on all devices (desktop, tablet, mobile)
- **Smooth Animations**: Subtle scroll animations and hover effects
- **Professional Typography**: Playfair Display for headings, Inter for body text
- **Color Palette**: Warm neutrals (beige, cream, brown) with gold accents

### Pages
1. **Home** - Hero section, featured items, why people love us, Instagram preview, testimonials
2. **Menu** - Organized categories (Coffee, Specialty Drinks, Cold Drinks, Food & Snacks)
3. **About** - Story, values, team members, study-friendly environment
4. **Contact** - Contact form, location map, FAQ, business information

### Functionality
- Mobile-friendly navigation with hamburger menu
- Smooth scrolling to anchor sections
- Interactive FAQ accordion
- Contact form with validation
- Scroll-triggered animations
- Active navigation highlighting

## 📁 Project Structure

```
halo-espresso-bar/
├── index.html          # Home page
├── menu.html           # Menu page
├── about.html          # About page
├── contact.html        # Contact page
├── css/
│   └── styles.css      # Main stylesheet
├── js/
│   └── main.js         # JavaScript functionality
├── images/             # All image assets
│   ├── hero-bg.jpg
│   ├── page-header-bg.jpg
│   ├── nutella-latte.jpg
│   ├── cappuccino.jpg
│   ├── cheesecake.jpg
│   ├── croissant.jpg
│   ├── insta-1.jpg through insta-6.jpg
│   ├── cafe-interior.jpg
│   ├── study-area.jpg
│   └── team-1.jpg through team-4.jpg
└── README.md           # This file
```

## 🎨 Design Specifications

### Colors
- **Primary**: #8B6914 (Warm gold/brown)
- **Primary Dark**: #6B4F10
- **Beige**: #F5F0E6
- **Cream**: #FFF8F0
- **Brown**: #4A3728
- **Dark Brown**: #2C1810

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)
- **Sizes**: Responsive scale from 1rem to 4rem

### Spacing
- Consistent spacing system using CSS custom properties
- Base unit: 1rem (16px)
- Scale: xs (0.25rem) to 3xl (4rem)

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional, for development)

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser

For local development with live reload:
```bash
# Using Python's built-in server
python -m http.server 8000

# Or using Node.js (if http-server is installed)
npx http-server
```

Then visit `http://localhost:8000` in your browser.

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

## ✨ Key Features Highlighted

### Menu Page
- Clean, organized layout with category navigation
- Popular items highlighted with badges
- Signature items specially marked
- Mobile-optimized display

### About Page
- Compelling brand story
- Core values showcase
- Team member profiles
- Study-friendly environment features

### Contact Page
- Functional contact form with validation
- Embedded Google Maps
- Comprehensive FAQ section
- Social media links

## 🔧 Customization

### Changing Colors
All colors are defined as CSS custom properties in `:root` within `styles.css`. Simply modify these values to change the color scheme:

```css
:root {
    --color-primary: #8B6914;
    --color-primary-dark: #6B4F10;
    /* ... other colors */
}
```

### Updating Menu Items
Menu items are defined in `menu.html`. Each item follows this structure:

```html
<div class="menu-item">
    <div class="menu-item-info">
        <h3>Item Name</h3>
        <p>Description</p>
        <span class="popular-tag"><i class="fas fa-star"></i> Popular</span>
    </div>
    <div class="menu-item-price">
        <span class="price">$5.00</span>
    </div>
</div>
```

### Adding Team Members
Team members are displayed in `about.html`. Add new members following this pattern:

```html
<div class="team-card">
    <div class="team-image">
        <img src="images/team-X.jpg" alt="Name">
    </div>
    <div class="team-info">
        <h3>Name</h3>
        <span class="team-role">Position</span>
        <p>Bio description</p>
    </div>
</div>
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📞 Contact Information

**Address**: 123 Coffee Lane, Downtown, City 12345  
**Phone**: (555) 123-4567  
**Email**: hello@haloespressobar.com  

**Hours**:
- Monday - Friday: 7:00 AM - 8:00 PM
- Saturday: 8:00 AM - 9:00 PM
- Sunday: 8:00 AM - 7:00 PM

## 🙏 Credits

- **Fonts**: Google Fonts (Playfair Display, Inter)
- **Icons**: Font Awesome 6.4.0
- **Images**: Unsplash (placeholder images)
- **Design**: Custom design inspired by modern café aesthetics

## 📄 License

This project is created for demonstration purposes. Feel free to use and modify for your own café or business.

---

**Built with ☕ and code by a professional web developer**