# PizzaNest 🍕
### Your Cravings, Our Delivery.

PizzaNest is a full-stack food ordering platform that connects customers with food vendors. Customers can explore menus, place orders, and track their order status, while vendors can manage their restaurants, menu items, and customer orders. Administrators can manage users, review menu submissions, and monitor platform transactions.

## 🌐 Project Links

- **Live Website:** [Add Live Website URL]
- **Client Repository:** [Add Client GitHub Repository URL]
- **Server Repository:** [Add Server GitHub Repository URL]

## ✨ Key Features

### Customer
- Browse available and approved menu items.
- Search and filter menu items by category.
- View menu item details.
- Add items to orders and place orders.
- View personal order history and order status.
- Manage profile information.

### Vendor
- Access a dedicated vendor dashboard.
- Add, edit, and delete menu items.
- Upload menu images using ImgBB.
- Manage incoming customer orders.
- Approve or reject customer orders.
- View subscription and transaction information.
- Free plan supports up to 3 menu items.
- Upgrade to Premium for unlimited menu items through Stripe.

### Admin
- Access a dedicated admin dashboard.
- View and manage registered users.
- Update user roles.
- Review and approve or reject vendor menu items.
- View platform transactions.
- Manage platform activities.

### General
- Email and password authentication.
- Google authentication.
- Role-based access for customers, vendors, and administrators.
- JWT-based API authentication and authorization.
- Responsive user interface.
- Light and dark theme support.

## 🛠️ Technology Stack

### Frontend (Client)
- Next.js 16.5.1
- React
- React DOM
- TypeScript
- Tailwind CSS
- Shadcn UI
- Better Auth
- MongoDB
- Stripe
- Lucide React
- Motion

### Backend (Server)
- Node.js
- Express.js
- MongoDB
- Better Auth JWT integration
- JOSE
- Stripe
- CORS
- Dotenv

### Other Tools and Services
- MongoDB Atlas — Database hosting
- ImgBB — Image hosting
- Stripe — Vendor subscription payments
- Google OAuth — Social authentication
- Git and GitHub — Version control

## 📦 Installation

### Prerequisites

Make sure you have installed:

- Node.js (v24.18.0 or compatible)
- npm
- Git
- MongoDB Atlas account
- Google OAuth credentials
- ImgBB API key
- Stripe account (for vendor subscriptions)

### 1. Clone the repositories

Clone the frontend:

```bash
git clone <CLIENT_REPOSITORY_URL>
cd pizzanest-client
npm install
```

Clone the backend in a separate directory:

```bash
git clone <SERVER_REPOSITORY_URL>
cd pizzanest-server
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the frontend root directory and a `.env` file in the backend root directory.

**Frontend environment variables:**

```env
DB_URL=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
NEXT_PUBLIC_SERVER_URL=
```

**Backend environment variables:**

```env
DB_URL=
CLIENT_URL=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
IMAGEBB_API_KEY=
```

Replace the empty values with your own credentials.

Do not commit environment files containing secret credentials to GitHub.

### 3. Run the Backend Locally

Open a terminal and navigate to the backend project:

```bash
cd pizzanest-server
npm install
nodemon index.js
```

The backend server should start on the configured local port (the frontend development configuration uses port 5000).

### 4. Run the Frontend Locally

Open another terminal and navigate to the frontend project:

```bash
cd pizzanest-client
npm install
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

Make sure both frontend and backend servers are running while using the application.

## 🔐 Authentication and Authorization

PizzaNest uses Better Auth for user authentication and JWT for securing protected backend API endpoints.

The platform supports three user roles:

- **Customer:** Can browse menus and manage personal orders.
- **Vendor:** Can manage menu items and customer orders.
- **Admin:** Can manage users, menu submissions, and platform transactions.

Protected backend routes verify JWT tokens and enforce role-based permissions.

## 💳 Payment Integration

Stripe is integrated for vendor Premium subscriptions.

- Free vendors can manage up to three menu items.
- Premium vendors can add unlimited menu items.
- Subscription payment verification is handled by the backend.

Customer ordering and payment flow is handled separately from the vendor subscription payment integration.

## 📁 Project Structure

The project is organized into two separate repositories:

```text
PizzaNest/
│
├── pizzanest-client/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   └── lib/
│   ├── public/
│   ├── package.json
│   └── ...
│
└── pizzanest-server/
    ├── config/
    ├── middleware/
    ├── routes/
    │   ├── admin/
    │   ├── customer/
    │   └── vendor/
    ├── index.js
    ├── package.json
    └── ...
```

## 👨‍💻 Developer

**PizzaNest** is a full-stack web development project built with Next.js, Express.js, MongoDB, and modern web technologies.

