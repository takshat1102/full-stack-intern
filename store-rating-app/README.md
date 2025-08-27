# Store Rating Application

A full-stack web application that allows users to submit ratings for stores registered on the platform. The application features role-based access control with three user types: System Administrator, Normal User, and Store Owner.

## Tech Stack

- **Backend**: ExpressJS with JWT authentication
- **Database**: PostgreSQL with Sequelize ORM
- **Frontend**: ReactJS with Vite for fast development builds
- **Styling**: TailwindCSS

## Features

### System Administrator
- Add new stores, normal users, and admin users
- Dashboard with system statistics (total users, stores, ratings)
- View and manage all users and stores
- Apply filters and search functionality
- View detailed user information including store owner ratings

### Normal User
- Sign up and login to the platform
- Update password after logging in
- View all registered stores with search functionality
- Submit and modify ratings (1-5 stars) for stores
- View store details including overall rating and personal rating

### Store Owner
- Login to the platform
- Update password after logging in
- View dashboard with store analytics
- See list of users who rated their store
- View average rating and rating distribution

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher) - Required for Vite
- PostgreSQL (v12 or higher)
- npm or yarn package manager

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a PostgreSQL database:
```sql
CREATE DATABASE store_rating_db;
```

4. Copy the environment file and configure:
```bash
cp .env.example .env
```

5. Update the `.env` file with your database credentials:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=store_rating_db
DB_USERNAME=your_username
DB_PASSWORD=your_password
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRES_IN=24h
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

6. Run database migrations:
```bash
npx sequelize-cli db:migrate
```

7. Seed the database with default admin user:
```bash
npx sequelize-cli db:seed:all
```

8. Start the backend server:
```bash
npm run dev
```

The backend will run on http://localhost:5000

### Frontend Setup (Vite)

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the Vite development server:
```bash
npm run dev
```

The frontend will run on http://localhost:3000 with hot module replacement (HMR).

### Production Build

To create a production build of the frontend:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```

## Vite Advantages

- **⚡ Fast Development**: Instant server start and lightning-fast HMR
- **🔥 Hot Module Replacement**: Changes reflect instantly without page reload
- **📦 Optimized Builds**: Efficient production builds with code splitting
- **🔧 Modern Tooling**: Native ES modules support and modern JavaScript features
- **⚙️ Simple Configuration**: Minimal config with sensible defaults

## Default Login Credentials

After running the seeder, you can login with the default admin account:
- **Email**: admin@storerating.com
- **Password**: Admin123!

## Form Validations

### Name
- Minimum: 20 characters
- Maximum: 60 characters

### Address
- Maximum: 400 characters

### Password
- Length: 8-16 characters
- Must include at least one uppercase letter
- Must include at least one special character

### Email
- Must follow standard email validation rules

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Users
- `GET /api/users` - Get all users (Admin only)
- `POST /api/users` - Create new user (Admin only)
- `PUT /api/users/password` - Update password

### Stores
- `GET /api/stores` - Get all stores
- `POST /api/stores` - Create new store (Admin only)
- `GET /api/stores/:id` - Get store by ID

### Ratings
- `POST /api/ratings` - Submit/update rating (Users only)
- `GET /api/ratings/user` - Get user's ratings
- `GET /api/ratings/store/:storeId` - Get store ratings (Store owner only)

### Dashboard
- `GET /api/dashboard/admin` - Admin dashboard data
- `GET /api/dashboard/store-owner` - Store owner dashboard data
- `GET /api/dashboard/user` - User dashboard data

## Database Schema

### Users Table
- id (Primary Key)
- name (String, 20-60 chars)
- email (String, Unique)
- password (String, Hashed)
- address (Text, max 400 chars)
- role (Enum: admin, user, store_owner)
- createdAt, updatedAt

### Stores Table
- id (Primary Key)
- name (String, 20-60 chars)
- email (String, Unique)
- address (Text, max 400 chars)
- ownerId (Foreign Key to Users)
- averageRating (Decimal, 0-5)
- totalRatings (Integer)
- createdAt, updatedAt

### Ratings Table
- id (Primary Key)
- userId (Foreign Key to Users)
- storeId (Foreign Key to Stores)
- rating (Integer, 1-5)
- createdAt, updatedAt
- Unique constraint on (userId, storeId)

## Development Features

- **Authentication**: JWT-based with role-based access control
- **Validation**: Comprehensive form validation on both frontend and backend
- **Responsive Design**: Mobile-friendly interface using TailwindCSS
- **Real-time Updates**: Automatic recalculation of store ratings
- **Search & Filter**: Advanced search and filtering capabilities
- **Sorting**: Table sorting for all data views
- **Error Handling**: Comprehensive error handling and user feedback
- **Security**: Password hashing, input validation, and CORS protection
- **Fast Development**: Vite provides instant startup and HMR

## Vite Configuration

The project includes:
- **Proxy Setup**: API calls are proxied to backend server
- **TailwindCSS**: Integrated with PostCSS for styling
- **ESLint**: Code linting with React-specific rules
- **Hot Reload**: Instant updates during development

## Production Considerations

1. **Environment Variables**: Ensure all sensitive data is in environment variables
2. **Database**: Use PostgreSQL with proper indexes for production
3. **Security**: Implement rate limiting and additional security headers
4. **Logging**: Add comprehensive logging for debugging and monitoring
5. **Deployment**: Consider using Docker for containerized deployment
6. **Build Optimization**: Vite provides optimized production builds automatically

## Troubleshooting

### Common Issues

1. **Database Connection**: Ensure PostgreSQL is running and credentials are correct
2. **Port Conflicts**: Change ports in configs if 3000 or 5000 are occupied
3. **Proxy Issues**: Vite proxy handles API calls automatically to localhost:5000
4. **Migration Errors**: Ensure database exists before running migrations
5. **Node Version**: Ensure Node.js v18+ for optimal Vite performance

### Vite-specific

1. **Import Errors**: Use `.jsx` extension for JSX files
2. **Environment Variables**: Use `VITE_` prefix for client-side variables
3. **Hot Reload Issues**: Check browser console and terminal for errors

### Support

For issues or questions, please check:
1. Console logs for detailed error messages
2. Network tab for API request/response details
3. Database logs for connection or query issues
4. Vite documentation for build-specific issues

## License

This project is for educational and assessment purposes.
