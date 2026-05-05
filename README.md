# SellBuddy - Campus Marketplace

SellBuddy is a modern, full-stack campus marketplace designed to help students buy and sell items within their university community. It features a sleek, responsive UI and a robust backend to handle product listings, user authentication, and secure messaging.

## 🚀 Features

- **User Authentication**: Secure sign-up and login using JWT and bcryptjs.
- **Product Listings**: Easily add items with images, descriptions, and price.
- **Image Management**: Integrated with Cloudinary for fast and reliable image hosting.
- **Interactive UI**: Built with React, Tailwind CSS, and Framer Motion for smooth animations and a premium feel.
- **Secure Messaging**: Connect buyers and sellers directly within the app.
- **Dashboard**: Manage your listings and profile from a centralized dashboard.

## 🛠️ Technology Stack

### Frontend
- **Framework**: [React](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Routing**: [React Router](https://reactrouter.com/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express](https://expressjs.com/)
- **ORM**: [Prisma](https://www.prisma.io/)
- **Database**: PostgreSQL (via Prisma)
- **Image Hosting**: [Cloudinary](https://cloudinary.com/)
- **Authentication**: JWT & Multer (for file uploads)

## 📦 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- PostgreSQL database
- Cloudinary account

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/prasadpatil405/SellBuddy.git
   cd SellBuddy
   ```

2. **Setup Server**:
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file in the `server` directory:
   ```env
   DATABASE_URL="your_postgresql_url"
   JWT_SECRET="your_secret_key"
   CLOUDINARY_CLOUD_NAME="your_cloud_name"
   CLOUDINARY_API_KEY="your_api_key"
   CLOUDINARY_API_SECRET="your_api_secret"
   ```

3. **Initialize Prisma**:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```

4. **Setup Client**:
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

1. **Start the Backend**:
   ```bash
   cd server
   node src/index.js
   ```

2. **Start the Frontend**:
   ```bash
   cd client
   npm run dev
   ```

## 📄 License
This project is licensed under the ISC License.
