# Retro Console Vault 🎮

A modern, responsive e-commerce website for selling limited edition used gaming consoles (PS5s, Xboxes, and Nintendo Switches).

## Features

- **Clean Landing Page**: Eye-catching hero section with featured consoles
- **Product Catalog**: Filterable product list with images, prices, and descriptions
- **About Section**: Company information and value propositions
- **Contact Form**: Integrated with EmailJS for sending messages
- **Mobile Responsive**: Fully optimized for all screen sizes
- **Modern UI**: Built with Tailwind CSS and Lucide icons

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **EmailJS** - Contact form email service

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd console-marketplace
```

2. Install dependencies:
```bash
npm install
```

3. Configure EmailJS (for contact form):
   - Sign up at [EmailJS](https://www.emailjs.com/)
   - Create an email service
   - Create an email template
   - Get your Service ID, Template ID, and Public Key
   - Update the credentials in `src/components/Contact.jsx`:
     ```javascript
     const serviceId = 'YOUR_SERVICE_ID';
     const templateId = 'YOUR_TEMPLATE_ID';
     const publicKey = 'YOUR_PUBLIC_KEY';
     ```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and visit `http://localhost:5173`

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
console-marketplace/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Navigation bar
│   │   ├── Hero.jsx          # Landing page hero section
│   │   ├── Products.jsx      # Product listing with filters
│   │   ├── ProductCard.jsx   # Individual product card
│   │   ├── About.jsx         # About section
│   │   ├── Contact.jsx       # Contact form with EmailJS
│   │   └── Footer.jsx        # Footer
│   ├── data/
│   │   └── products.js       # Product data
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Customization

### Adding Products

Edit `src/data/products.js` to add or modify products:

```javascript
{
  id: 1,
  name: "Console Name",
  price: 599.99,
  condition: "Excellent",
  image: "image-url",
  description: "Description",
  category: "PS5", // or "Xbox", "Switch"
  featured: true,
  stock: 1
}
```

### Styling

- Global styles: `src/index.css`
- Tailwind config: `tailwind.config.js`
- Component-specific styles: Use Tailwind utility classes

### Images

Replace placeholder images with your own:
- Update image URLs in `src/data/products.js`
- Use high-quality images (recommended: 800x600px or higher)

## EmailJS Setup Guide

1. Create an account at [EmailJS](https://www.emailjs.com/)
2. Add an email service (Gmail, Outlook, etc.)
3. Create an email template with these variables:
   - `{{from_name}}` - Sender's name
   - `{{from_email}}` - Sender's email
   - `{{phone}}` - Sender's phone
   - `{{message}}` - Message content
   - `{{to_name}}` - Your business name
4. Copy your credentials and update `Contact.jsx`

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For questions or issues, please contact: contact@retroconsolevault.com

---

Built with ❤️ for gamers and collectors
