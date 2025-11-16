# Real Estate Assessment Project

## Overview

This project consists of two main parts:

1. **Mobile App**: Built with **React Native** using **Expo** for cross-platform development. The app allows users to view real estate projects, transactions, and communicate through a chat system.
2. **Backend**: Built with **NestJS**, using **Prisma** as the ORM and **PostgreSQL** as the database. The backend handles real estate project management, transactions, group chat functionality, and messages.

## Features

- **Mobile App**:
  - View **projects** and **transactions**.
  - Real-time **chat** functionality.
  - Language toggle between **English** and **French**.
- **Backend**:
  - Manage **projects** (create, view).
  - Handle **transactions** between buyers and sellers.
  - Support for **group chats** and **messages**.
  - **Localization** with support for **English** and **French**.

---

## Technologies Used

### **Mobile App**:

- **React Native** (with Expo)
- **React Navigation** for navigating between screens.
- **Axios** for API calls.
- **i18next** for language translation (English and French).
- **FlatList** for efficient list rendering.

### **Backend**:

- **NestJS** for backend framework.
- **Prisma** for database ORM.
- **PostgreSQL** for the database.
- **Axios** for HTTP requests.
- **WebSocket** for real-time messaging (optional enhancement).

---

## Mobile App Setup

### **Prerequisites**

- Install **Node.js** (version 14.x or later).
- Install **Expo CLI** globally:

  ```bash
  npm install -g expo-cli
  ```

## Steps to Set Up

Clone the repository:

```
git clone <your-repository-url>
```

## Install dependencies:

```
yarn install
```

## Start the app:

```
expo start  or yarn run android or ios
```

## API URL:

```
The mobile app expects the backend API to be running locally at http://192.168.1.105:3000. Ensure the backend is running or update the API URL in the app's code.
```

### Backend Setup

Prerequisites

    Install Node.js (version 18.x or later).

    Install Yarn globally (optional, if not using npm):

```
npm install -g yarn
```

## Set up PostgreSQL:

    Create a .env file in the root directory with the database connection string:

```
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/real_estate_db?schema=public"
```

## Run the Prisma migrations to set up the database schema:

```
npx prisma migrate dev --name init
```

## Start the backend server:

```
yarn start:dev
```

# Or, if using npm:

```
npm run start:dev
```

The backend server will run at http://localhost:3000.

## API Endpoints

```

Users:

POST /users: Create a new user.

Projects:

POST /projects: Create a new project.

GET /projects: Retrieve all projects.

Transactions:

POST /transactions: Create a new transaction.

GET /transactions?projectId=x: Get transactions for a specific project.

Group Chats:

POST /group-chats: Create a new group chat.

POST /group-chats/{id}/users: Add users to a group chat.

Messages:

POST /messages: Send a message in a group chat.

GET /messages?chatId=x: Retrieve messages from a specific chat.
```
