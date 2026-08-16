# Pet Panchayat - Backend API

This is the Node.js/Express backend server that securely powers the Pet Panchayat Rating System platform. It handles all authentication, business logic, and database operations.

## Live Deployment Links

* **Frontend Application:** [https://rating-system-frontend-delta.vercel.app](https://rating-system-frontend-delta.vercel.app)
* **Backend API URL:** [https://rating-system-backend-jblk.onrender.com/api](https://rating-system-backend-jblk.onrender.com/api)

## System Overview

<div align="center">
  <img src="./assets/screenshot1.png" width="45%" alt="Dashboard Overview" />
  &nbsp;
  <img src="./assets/screenshot2.png" width="45%" alt="Data Management" />
</div>

## Technologies Used

* Node.js & Express.js (REST API framework)
* MySQL2 (Database Driver)
* bcryptjs (Password Hashing)
* jsonwebtoken (JWT Authentication)
* cors & dotenv (Security & Environment configuration)
* Hosted securely on Render, with the database on Aiven Cloud.

## Core Backend Architecture

### Authentication System
* Stateless JWT (JSON Web Token) based authentication.
* Secure password hashing using bcrypt before storing in the database.
* Role-based access control middleware to restrict endpoints to Admins, Retailers, or Customers.

### Database Schema
* **Users Table:** Stores names, validated emails, hashed passwords, addresses, and strict roles (`System Admin`, `Store Owner`, `Normal User`).
* **Stores Table:** Links to the Users table using a foreign key (`owner_id`) with cascading deletes. Stores the branch name, email, and address.
* **Ratings Table:** A junction table that records individual 1-5 star ratings. Enforces data integrity by linking the `user_id` and `store_id` and preventing multiple distinct votes from the same user via an UPSERT mechanism.

### API Endpoints Overview
1. `/api/auth`: Handles user registration, login, and password updates.
2. `/api/users`: Allows admins to create and list users dynamically based on role filters.
3. `/api/stores`: Manages the creation and retrieval of branch details and their aggregated ratings.
4. `/api/ratings`: Handles submitting and updating individual branch ratings.
5. `/api/dashboard`: Serves complex aggregated statistics (averages, counts, and historical ledgers) dynamically tailored to the currently authenticated user's role.

## Local Setup Instructions

1. Clone the repository.
2. Install dependencies:
   `npm install`
3. Create a `.env` file in the root directory matching the following structure:
   `DB_HOST=your_db_host`
   `DB_USER=your_db_user`
   `DB_PASSWORD=your_db_password`
   `DB_NAME=your_db_name`
   `DB_PORT=your_db_port`
   `DB_SSL=true`
   `JWT_SECRET=your_super_secret_key`
   `PORT=5000`
4. Start the development server:
   `npm run dev`
