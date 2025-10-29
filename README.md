# TechMart - Online Shopping Website

A complete, fully functional online shopping website built with HTML, CSS, and JavaScript. This project demonstrates modern web development practices including responsive design, client-side validation, and dynamic cart management.

## 🚀 Features

- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop devices
- **5 Product Categories**: Personal Computers, Smart Phones, Hardware Accessories, Application Software, System Software
- **10 Sample Products**: Fully detailed products with images, specifications, and pricing
- **Dynamic Shopping Cart**: Add, remove, and update quantities with real-time calculations
- **Client-Side Validation**: Email format validation on contact form
- **Local Storage**: Cart persists across page refreshes
- **Toast Notifications**: User-friendly feedback when adding items to cart
- **Accessible**: Semantic HTML, ARIA attributes, and keyboard navigation support

## 📁 Project Structure

\`\`\`
online-shopping-website/
├── index.html              # Main homepage with vision, mission, about, and contact form
├── categories.html         # Categories page with 5 product categories
├── products.html           # Products listing page with filtering
├── cart.html              # Shopping cart with calculations
├── css/
│   └── styles.css         # All styling and responsive design
├── js/
│   └── script.js          # All JavaScript functionality
├── images/                # Product and category images
│   ├── logo.png
│   ├── category-*.png     # Category icons
│   └── product-*.png      # Product images
└── README.md              # This file
\`\`\`

## 🎯 Assignment Requirements Implementation

### 1. Main Page (index.html) ✅
- ✅ Website title and visible logo
- ✅ Vision and mission section
- ✅ About the developer section
- ✅ Contact form with client-side email validation
- ✅ Navigation links to all interior pages

### 2. Categories Page (categories.html) ✅
- ✅ 5 categories with images and descriptions:
  - Personal Computers
  - Smart Phones
  - Hardware Accessories
  - Application Software
  - System Software
- ✅ "View Products" buttons that filter products by category

### 3. Products Page (products.html) ✅
- ✅ 10 products across all categories
- ✅ Each product includes: image, name, specifications, price
- ✅ Quantity selector for each product
- ✅ "Add to Cart" functionality
- ✅ Category filtering via dropdown and URL parameters

### 4. Cart Page (cart.html) ✅
- ✅ Display all cart items with images
- ✅ Show quantities, unit prices, and subtotals
- ✅ Update quantity buttons (+/-)
- ✅ Remove item functionality
- ✅ Dynamic calculations: subtotal, tax (10%), and grand total
- ✅ Checkout button with confirmation

### 5. Technical Requirements ✅
- ✅ Valid XHTML-style HTML markup
- ✅ CSS for all layout and styling
- ✅ JavaScript for all interactivity
- ✅ Responsive design (mobile-first approach)
- ✅ Accessible features (semantic tags, alt text, labels)
- ✅ Well-commented code
- ✅ No console errors

### 6. Extra Features ✅
- ✅ Toast notification when products are added to cart
- ✅ Cart persistence using localStorage
- ✅ Cart count badge in navigation
- ✅ Smooth animations and transitions
- ✅ Professional, clean design

## 🖥️ How to Run

### Option 1: Local Browser
1. Download and extract all files
2. Open `index.html` in any modern web browser (Chrome, Firefox, Safari, Edge)
3. Navigate through the site using the navigation menu

### Option 2: Replit
1. Create a new HTML/CSS/JS Repl on Replit
2. Upload all files maintaining the folder structure
3. Click "Run" to start the web server
4. The site will open in the Replit preview pane

### Option 3: Live Server (VS Code)
1. Open the project folder in VS Code
2. Install the "Live Server" extension
3. Right-click on `index.html` and select "Open with Live Server"
4. The site will open in your default browser with auto-reload

## 🧪 Testing the Features

### Contact Form Validation
1. Go to the homepage (index.html)
2. Scroll to the "Contact Us" section
3. Try submitting with invalid email formats to see validation
4. Submit with valid data to see success message

### Category Filtering
1. Go to Categories page
2. Click "View Products" on any category
3. Products page will load showing only that category's products
4. Use the dropdown filter to switch between categories

### Shopping Cart
1. Go to Products page
2. Select quantity and click "Add to Cart" on any product
3. Notice the cart count badge update in navigation
4. Go to Cart page to see all items
5. Test quantity update (+/-) buttons
6. Test remove item functionality
7. Observe real-time total calculations

### Responsive Design
1. Resize your browser window
2. Test on mobile device or use browser dev tools
3. Verify layout adapts properly at different screen sizes

## 💻 Technologies Used

- **HTML5**: Semantic markup with XHTML-style syntax
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Vanilla JS for all functionality
- **LocalStorage API**: Cart persistence
- **Responsive Design**: Mobile-first approach with media queries

## 📝 Code Comments

All code files include detailed comments explaining:
- Major sections and their purpose
- Complex logic and calculations
- Event handlers and their functionality
- CSS layout strategies

## 🎨 Design Choices

- **Color Scheme**: Professional blue and purple gradient with green accents
- **Typography**: Clean, readable Segoe UI font family
- **Layout**: Grid-based responsive layouts
- **Interactions**: Smooth transitions and hover effects
- **Accessibility**: High contrast, semantic HTML, keyboard navigation

## 📊 Sample Data

The project includes 10 products across 5 categories:
- 2 Personal Computers
- 2 Smart Phones
- 2 Hardware Accessories
- 2 Application Software
- 2 System Software

Each product has realistic specifications and pricing for testing purposes.

## ✨ Browser Compatibility

Tested and working on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📄 License

This is a student project created for educational purposes.

## 👨‍💻 Developer

Created as part of a web development course assignment demonstrating proficiency in HTML, CSS, and JavaScript.

---

**Note**: This is a front-end only project. No actual purchases are processed. All data is stored locally in the browser.
