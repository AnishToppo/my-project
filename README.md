# 🌟 Retro Website Hub

A vibrant, retro-style platform where creators can share their websites and users can discover amazing web creations. Built with a colorful neon aesthetic and modern web technologies.

## ✨ Features

### 🎨 Retro Aesthetic
- **Neon Color Palette**: Vibrant pink, blue, green, yellow, and purple colors
- **Grid Patterns**: Retro computer grid backgrounds and overlays
- **Typography**: Retro fonts including Press Start 2P, VT323, and Orbitron
- **Animations**: Smooth hover effects, neon glows, and floating animations

### 🔐 User Management
- **User Registration & Login**: Secure authentication with JWT tokens
- **Profile Management**: Customizable profiles with social media links
- **Avatar Support**: User profile pictures and customization

### 🌐 Website Sharing
- **Submit Websites**: Easy form to share website links, images, and descriptions
- **Rich Content**: Support for multiple images, tags, and SEO metadata
- **Categories**: Organized by portfolio, business, blog, e-commerce, tools, etc.
- **Search & Filter**: Find websites by category, tags, or search terms

### 📊 Discovery & Engagement
- **Browse Websites**: Discover new websites with pagination and sorting
- **Like & Comment**: Engage with other users' submissions
- **Rating System**: Rate websites and see community feedback
- **View Tracking**: Monitor website popularity and engagement

### 🚀 SEO Optimized
- **Meta Tags**: Custom title, description, and keywords for each website
- **Structured Data**: Proper HTML semantics and accessibility
- **Search Optimization**: Full-text search across titles, descriptions, and tags
- **Social Sharing**: Easy sharing with social media platforms

## 🛠️ Technology Stack

### Backend
- **Node.js** with Express.js framework
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Multer** for file uploads
- **Helmet** for security headers

### Frontend
- **React 18** with modern hooks
- **React Router** for navigation
- **Framer Motion** for animations
- **Axios** for API communication
- **Lucide React** for icons
- **Custom CSS** with CSS variables and animations

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd retro-website-hub
   ```

2. **Install backend dependencies**
   ```bash
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. **Start the development servers**

   **Backend (Terminal 1):**
   ```bash
   npm run dev
   ```

   **Frontend (Terminal 2):**
   ```bash
   npm run client
   ```

6. **Open your browser**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/retro-website-hub

# JWT
JWT_SECRET=your-super-secret-jwt-key-here

# Client URL
CLIENT_URL=http://localhost:3000

# Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### MongoDB Setup

1. **Local MongoDB:**
   ```bash
   # Install MongoDB locally
   brew install mongodb-community
   
   # Start MongoDB service
   brew services start mongodb-community
   ```

2. **Cloud MongoDB (MongoDB Atlas):**
   - Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Create a new cluster
   - Get connection string and update MONGODB_URI

## 📁 Project Structure

```
retro-website-hub/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── context/       # React context
│   │   ├── styles/        # CSS styles
│   │   └── App.js         # Main app component
│   └── package.json
├── models/                 # MongoDB models
├── routes/                 # API routes
├── middleware/             # Express middleware
├── server.js              # Main server file
├── package.json           # Backend dependencies
└── README.md
```

## 🎯 Key Components

### Backend Models
- **User**: Authentication, profile, social links
- **Website**: Title, description, images, tags, SEO data

### Frontend Components
- **Navbar**: Navigation with retro styling
- **Home**: Website discovery with search and filters
- **Login/Register**: Authentication forms
- **Dashboard**: User's submitted websites
- **WebsiteForm**: Submit new websites
- **WebsiteDetail**: Detailed view with comments
- **Profile**: User profile management

## 🔍 SEO Features

### Technical SEO
- Semantic HTML structure
- Meta tags and descriptions
- Open Graph tags for social sharing
- Structured data markup
- Fast loading with optimized images

### Content SEO
- Category-based organization
- Tag system for better discovery
- Search functionality across content
- User-generated content with moderation
- Mobile-responsive design

## 🎨 Customization

### Colors
The retro theme uses CSS variables for easy customization:

```css
:root {
  --neon-pink: #ff6ec7;
  --neon-blue: #00d4ff;
  --neon-green: #39ff14;
  --neon-yellow: #ffff00;
  --neon-purple: #9d4edd;
}
```

### Fonts
- **Press Start 2P**: Headings and buttons
- **VT323**: Body text and forms
- **Orbitron**: Special elements

## 🚀 Deployment

### Backend Deployment
1. Set environment variables
2. Build the application: `npm run build`
3. Deploy to your preferred hosting service

### Frontend Deployment
1. Build the React app: `cd client && npm run build`
2. Deploy the `build` folder to your hosting service

### Recommended Hosting
- **Backend**: Heroku, Railway, or DigitalOcean
- **Frontend**: Vercel, Netlify, or GitHub Pages
- **Database**: MongoDB Atlas

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## �� License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Retro gaming aesthetic inspiration
- Modern web development best practices
- Open source community contributions

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Built with ❤️ and neon lights for the retro web community!**
# my-project
