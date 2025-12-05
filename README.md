# 🎵 KVerse - KPOP Fan Community App

> **Capstone Project by Manasa**  
> A social platform for KPOP fans to connect, share, compete, and celebrate their love for K-pop culture.

<div align="center">

![KVerse Logo](https://via.placeholder.com/200x200/C026D3/FFFFFF?text=KVerse)

[![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)

</div>

---

## 📖 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Screenshots](#screenshots)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

---

## 🎯 About

KVerse is a mobile-first social platform designed specifically for KPOP enthusiasts. It combines social networking, gamification, and community engagement to create an immersive experience for fans worldwide.

### 🌟 Key Highlights

- **Community-Driven**: Share your thoughts, experiences, and fan art
- **Gamified Experience**: Earn points, level up, and unlock exclusive rewards
- **Competitive Challenges**: Participate in dance, singing, and creative challenges
- **Interactive Games**: Test your KPOP knowledge with fun mini-games
- **Global Leaderboard**: Compete with fans worldwide
- **Rewards System**: Redeem points for virtual items and exclusive merchandise

### 🎓 Academic Context

This project was developed as a capstone project, demonstrating:
- Full-stack mobile application development
- RESTful API design and implementation
- Modern React Native & Expo ecosystem
- Database design and management
- User authentication and authorization
- Real-time data synchronization
- Cloud storage integration
- Push notification system

---

## ✨ Features

### 🔐 Authentication & User Management
- Email/password registration and login
- Secure JWT-based authentication
- User profiles with customization options
- Daily login streak tracking
- Profile picture upload

### 📝 Social Features
- Create, edit, and delete posts
- Upload images and videos (up to 60s)
- Like and comment on posts
- Tag posts with KPOP groups
- Share posts with friends
- Content moderation

### 🏆 Challenges
- **Dance Challenges**: Show off your best moves
- **Singing Challenges**: Cover your favorite songs
- **Creative Challenges**: Fan art and creative content
- Community voting system
- Winner announcements and prizes

### 🎮 Mini-Games
- **Complete the Lyrics**: Fill in missing lyrics from popular songs
- **Guess the Song**: Identify songs from audio clips
- **Member Match**: Match members to their groups
- Score tracking and leaderboards

### 📊 Gamification
- **Points System**: Earn points for all activities
- **Level System**: Progress through levels based on points
- **Badges**: Unlock achievement badges
- **Daily Rewards**: Login streaks and bonuses
- **Leaderboard**: Global and group-specific rankings

### 🎁 Rewards Store
- Virtual rewards (themes, stickers, badges)
- Physical rewards (merchandise discounts)
- Point-based redemption
- Limited edition items
- Inventory management

### 🔔 Push Notifications
- Post interaction notifications (likes, comments)
- Challenge updates and reminders
- Points earned alerts
- Level up celebrations
- New reward announcements

---

## 🛠 Tech Stack

### Frontend (Mobile App)
- **Framework**: React Native with Expo
- **Navigation**: React Navigation 6
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Storage**: AsyncStorage
- **UI Components**: 
  - Expo Linear Gradient
  - Expo Vector Icons
  - React Native Reanimated
- **Media**: 
  - Expo Image Picker
  - Expo AV (Audio/Video)
- **Notifications**: Firebase Cloud Messaging

### Backend (API Server)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: 
  - Helmet.js
  - CORS
  - Bcrypt for password hashing
  - Rate limiting
- **File Upload**: Multer + Cloudinary
- **Real-time**: Firebase Admin SDK

### Cloud Services
- **Database**: MongoDB Atlas
- **Media Storage**: Cloudinary
- **Push Notifications**: Firebase Cloud Messaging
- **Deployment**: Heroku / Vercel (Backend)

---

## 📸 Screenshots

### Authentication Flow
| Welcome Screen | Login | Register |
|---------------|-------|----------|
| ![Welcome](https://via.placeholder.com/250x450/6B21A8/FFFFFF?text=Welcome) | ![Login](https://via.placeholder.com/250x450/7C3AED/FFFFFF?text=Login) | ![Register](https://via.placeholder.com/250x450/C026D3/FFFFFF?text=Register) |

### Main Features
| Feed | Challenges | Games | Profile |
|------|-----------|-------|---------|
| ![Feed](https://via.placeholder.com/200x350/1F1235/FFFFFF?text=Feed) | ![Challenges](https://via.placeholder.com/200x350/2D1B4E/FFFFFF?text=Challenges) | ![Games](https://via.placeholder.com/200x350/6B21A8/FFFFFF?text=Games) | ![Profile](https://via.placeholder.com/200x350/C026D3/FFFFFF?text=Profile) |

### Additional Screens
| Leaderboard | Rewards Store |
|------------|---------------|
| ![Leaderboard](https://via.placeholder.com/250x450/EC4899/FFFFFF?text=Leaderboard) | ![Rewards](https://via.placeholder.com/250x450/7C3AED/FFFFFF?text=Rewards) |

---

## 🚀 Installation

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)
- **Expo CLI**: `npm install -g expo-cli`
- **Git**
- **Android Studio** (for Android) or **Xcode** (for iOS, macOS only)

### Backend Setup

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/kverse.git
cd kverse
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Create environment file**
```bash
cp .env.example .env
```

4. **Configure environment variables** (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/kverse
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Cloudinary (for media storage)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Firebase (for push notifications)
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY=your_private_key
FIREBASE_CLIENT_EMAIL=your_client_email
```

5. **Seed the database** (optional)
```bash
npm run seed
```

6. **Start the backend server**
```bash
npm run dev
```

The server should now be running on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd ../frontend
```

2. **Install frontend dependencies**
```bash
npm install
# or
expo install
```

3. **Install Expo packages**
```bash
expo install expo-linear-gradient @expo/vector-icons expo-image-picker expo-av
```

4. **Update API URL** (if needed)

Edit `src/services/api.js`:
```javascript
const API_URL = 'http://localhost:5000/api'; // For iOS Simulator
// const API_URL = 'http://10.0.2.2:5000/api'; // For Android Emulator
// const API_URL = 'http://YOUR_IP:5000/api'; // For real device
```

5. **Start the Expo development server**
```bash
expo start
```

6. **Run on device/emulator**
- Press `i` for iOS Simulator
- Press `a` for Android Emulator
- Scan QR code with Expo Go app on your phone

---

## 💻 Usage

### First Time Setup

1. **Start MongoDB**
```bash
mongod
# or if using MongoDB Atlas, ensure your connection string is correct
```

2. **Start Backend Server**
```bash
cd backend
npm run dev
```

3. **Start Frontend**
```bash
cd frontend
expo start
```

### Testing the App

1. **Register a new account**
   - Open the app
   - Click "Join" or "Register"
   - Fill in your details
   - Get 50 welcome points!

2. **Create your first post**
   - Navigate to Feed
   - Click the "+" button
   - Write a post about your favorite KPOP group
   - Earn 10 points!

3. **Explore features**
   - Join a challenge
   - Play a mini-game
   - Check the leaderboard
   - Redeem rewards

---

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "username": "kpopfan",
  "displayName": "KPOP Fan",
  "password": "password123"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "username": "kpopfan",
    "displayName": "KPOP Fan",
    "points": 50
  }
}
```

### Posts

#### Get All Posts
```http
GET /api/posts?page=1&limit=20
```

#### Create Post
```http
POST /api/posts
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "My First Post",
  "body": "I love BTS!",
  "tags": ["BTS", "Army"]
}
```

For complete API documentation, see [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)

---

## 📁 Project Structure

```
kverse/
├── backend/                    # Backend API
│   ├── src/
│   │   ├── config/            # Configuration files
│   │   ├── models/            # Database models
│   │   │   ├── User.js
│   │   │   ├── Post.js
│   │   │   ├── Challenge.js
│   │   │   └── ...
│   │   ├── routes/            # API routes
│   │   │   ├── auth.js
│   │   │   ├── posts.js
│   │   │   └── ...
│   │   ├── controllers/       # Route controllers
│   │   ├── middleware/        # Custom middleware
│   │   ├── utils/            # Utility functions
│   │   └── index.js          # Entry point
│   ├── package.json
│   └── .env
│
├── frontend/                   # React Native (Expo) App
│   ├── src/
│   │   ├── navigation/        # Navigation setup
│   │   │   ├── AppNavigator.js
│   │   │   └── AuthNavigator.js
│   │   ├── screens/          # App screens
│   │   │   ├── auth/         # Authentication screens
│   │   │   ├── feed/         # Feed screens
│   │   │   ├── challenges/   # Challenge screens
│   │   │   ├── games/        # Game screens
│   │   │   ├── leaderboard/  # Leaderboard screen
│   │   │   ├── rewards/      # Rewards screen
│   │   │   └── profile/      # Profile screens
│   │   ├── components/       # Reusable components
│   │   │   ├── common/       # Common components
│   │   │   └── feed/         # Feed-specific components
│   │   ├── context/          # React Context
│   │   │   ├── AuthContext.js
│   │   │   └── ThemeContext.js
│   │   ├── services/         # API services
│   │   │   ├── api.js
│   │   │   └── notifications.js
│   │   ├── utils/            # Utility functions
│   │   └── App.js            # Entry point
│   ├── assets/               # Images, fonts, etc.
│   ├── app.json              # Expo configuration
│   └── package.json
│
├── README.md                  # This file
└── .gitignore
```

---

## 🎨 Design System

### Color Palette
```css
Primary:     #C026D3 (Fuchsia)
Secondary:   #7C3AED (Purple)
Background:  #1F1235 (Dark Purple)
Card:        #2D1B4E (Medium Purple)
Accent:      #EC4899 (Pink)
Success:     #10B981 (Green)
Error:       #EF4444 (Red)
```

### Typography
- **Headers**: Bold, 24-32px
- **Body**: Regular, 14-16px
- **Captions**: Regular, 12-14px

---

## 🏆 Points & Rewards System

| Action | Points Earned |
|--------|---------------|
| Register Account | +50 |
| Daily Login | +5 |
| Create Post | +10 |
| Post with Media | +15 |
| Like Post | +2 |
| Comment on Post | +2 |
| Submit Challenge | +20 |
| Win Challenge | +150 |
| Win Mini-Game | +30 |

### Level System
- **Level 1**: 0-499 points
- **Level 2**: 500-999 points
- **Level 3**: 1000-1499 points
- **Level 4**: 1500-1999 points
- And so on...

---

## 🧪 Testing

### Run Backend Tests
```bash
cd backend
npm test
```

### Run Frontend Tests
```bash
cd frontend
npm test
```

### Manual Testing Checklist
- [ ] User registration
- [ ] User login
- [ ] Create post
- [ ] Like/comment on post
- [ ] Join challenge
- [ ] Play game
- [ ] View leaderboard
- [ ] Redeem reward
- [ ] Receive notification

---

## 📱 Deployment

### Backend Deployment (Heroku)
```bash
cd backend
heroku create kverse-api
git push heroku main
```

### Frontend Deployment (Expo)
```bash
cd frontend
expo build:android
expo build:ios
```

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👩‍💻 Author

**Manasa**  
Capstone Project 2024-2025

- GitHub: [@manasa](https://github.com/manasa)
- Email: manasa@example.com
- LinkedIn: [Manasa](https://linkedin.com/in/manasa)

---

## 🙏 Acknowledgments

- **Supervisors**: [Your Supervisor Names]
- **Institution**: [Your University/College Name]
- **KPOP Community**: For inspiring this project
- **Open Source Libraries**: All the amazing tools and libraries used

---

## 📞 Support

For any questions or issues:
- 📧 Email: support@kverse.com
- 💬 GitHub Issues: [Create an issue](https://github.com/yourusername/kverse/issues)
- 📱 Discord: [Join our community](https://discord.gg/kverse)

---

## 🗺️ Roadmap

### Upcoming Features
- [ ] Video posts (longer than 60s)
- [ ] Live streaming
- [ ] Group chat functionality
- [ ] Merchandise marketplace
- [ ] Event calendar
- [ ] Fan club subscriptions
- [ ] Multi-language support
- [ ] Dark/Light theme toggle

---

## 📊 Project Statistics

- **Development Time**: 9 weeks
- **Lines of Code**: ~15,000+
- **API Endpoints**: 25+
- **Screens**: 15+
- **Components**: 30+

---

<div align="center">

### Made with 💜 for the KPOP community

**⭐ Star this repo if you like it!**

</div>

---

## 🎓 Academic Declaration

This project was developed as part of my capstone project requirements. All code is original and written by me, with proper attribution to open-source libraries and frameworks used.

**Date**: December 2024  
**Project Supervisor**: [Supervisor Name]  
**Institution**: [Your Institution]

---

## 📖 Documentation

- [Installation Guide](./docs/INSTALLATION.md)
- [API Documentation](./docs/API.md)
- [User Guide](./docs/USER_GUIDE.md)
- [Developer Guide](./docs/DEVELOPER_GUIDE.md)
- [Troubleshooting](./docs/TROUBLESHOOTING.md)

---
