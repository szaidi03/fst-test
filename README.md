# CDC Demo Test - Survey Management System

[![CI/CD Pipeline](https://github.com/szaidi03/fst-test/workflows/CI/CD%20Pipeline/badge.svg)](https://github.com/szaidi03/fst-test/actions)

A comprehensive Survey Management System built with modern web technologies, developed by Assyst Inc.

## 🏗️ Architecture

This project follows a modern N-tier architecture with a clear separation of concerns:

- **Frontend**: Angular 20+ with Angular Material and NgRx Signals
- **Backend**: Express.js with TypeScript
- **Database**: PostgreSQL 15
- **Containerization**: Docker & Docker Compose
- **CI/CD**: GitHub Actions

## 📋 Features

- 🔐 User Authentication & Authorization
- 📝 Survey Creation & Management
- 📊 Survey Response Collection
- 📈 Results & Reporting
- 🎨 Modern, Responsive UI with Angular Material
- 🔄 Real-time State Management with NgRx Signals
- 🐳 Fully Containerized Architecture

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Docker Desktop
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/szaidi03/fst-test.git
   cd fst-test
   ```

2. **Start the database (Development)**
   ```bash
   docker-compose -f docker-compose.dev.yml up -d
   ```

3. **Install dependencies**
   ```bash
   # Install all dependencies at once
   npm run install:all

   # Or install separately
   cd frontend && npm install
   cd ../backend && npm install
   ```

4. **Start the development servers**

   **Backend:**
   ```bash
   cd backend
   npm run dev
   ```
   Backend will run on http://localhost:3000

   **Frontend:**
   ```bash
   cd frontend
   npm start
   ```
   Frontend will run on http://localhost:4200

## 🐳 Docker Deployment

### Full Stack with Docker Compose

```bash
# Build and start all services
docker-compose up --build

# Run in detached mode
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f
```

Services will be available at:
- Frontend: http://localhost:4200
- Backend API: http://localhost:3000
- PostgreSQL: localhost:5432

## 📁 Project Structure

```
cdc-demo-test/
├── frontend/                 # Angular application
│   ├── src/
│   │   ├── app/             # Application modules and components
│   │   ├── environments/    # Environment configurations
│   │   └── styles/          # Global SASS styles
│   ├── Dockerfile
│   └── nginx.conf
├── backend/                 # Express.js API
│   ├── src/
│   │   ├── entities/        # TypeORM entities
│   │   ├── controllers/     # API controllers
│   │   ├── services/        # Business logic
│   │   ├── routes/          # API routes
│   │   ├── middlewares/     # Express middleware
│   │   └── utils/           # Utility functions
│   ├── Dockerfile
│   └── .env.example
├── .github/
│   └── workflows/           # GitHub Actions CI/CD
├── docker-compose.yml       # Production Docker Compose
├── docker-compose.dev.yml   # Development Docker Compose
└── package.json             # Root package.json for monorepo
```

## 🔧 Development

### Backend Development

```bash
cd backend

# Run in development mode with hot reload
npm run dev

# Build for production
npm run build

# Run tests
npm test
```

### Frontend Development

```bash
cd frontend

# Start development server
npm start

# Build for production
npm run build

# Run unit tests
npm test

# Run E2E tests
npx playwright test
```

## 🧪 Testing

### Unit Tests
- **Frontend**: Karma + Jasmine
- **Backend**: (To be configured)

### E2E Tests
- **Playwright** for end-to-end testing

### Running Tests

```bash
# Frontend unit tests
cd frontend && npm test

# Frontend E2E tests
cd frontend && npx playwright test

# Backend tests
cd backend && npm test
```

## 📦 Building for Production

```bash
# Build both frontend and backend
npm run build:frontend
npm run build:backend

# Or use Docker
docker-compose build
```

## 🌍 Environment Variables

### Backend (.env)

```env
PORT=3000
NODE_ENV=production

# Database
DB_HOST=db
DB_PORT=5432
DB_USER=user
DB_PASSWORD=password
DB_NAME=cdc_survey_db

# JWT
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=1h
```

### Frontend (environment.ts)

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000',
  appName: 'CDC Survey Management',
  version: '1.0.0'
};
```

## 🔒 Security

- Password hashing with bcrypt
- JWT-based authentication
- CORS configuration
- Input validation
- SQL injection prevention via TypeORM
- Security headers in Nginx

## 📚 API Documentation

### Base URL
- Development: `http://localhost:3000`
- Production: `/api`

### Endpoints

#### Health Check
```
GET /health
```

#### Authentication (Coming Soon)
```
POST /auth/register
POST /auth/login
```

#### Surveys (Coming Soon)
```
GET    /surveys
POST   /surveys
GET    /surveys/:id
PUT    /surveys/:id
DELETE /surveys/:id
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 👥 Authors

**Assyst Inc**

## 🙏 Acknowledgments

- Angular Team
- Express.js Community
- TypeORM Contributors
- PostgreSQL Community

## 📞 Support

For issues and questions, please use the [GitHub Issues](https://github.com/szaidi03/fst-test/issues) page.

---

**Version**: 1.0.0
**Last Updated**: November 2025
