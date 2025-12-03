# UCU Innovators Hub

A comprehensive platform for showcasing student innovations and research projects at Uganda Christian University.

## Features

### For Students
- ✅ User registration and authentication
- ✅ Submit projects with detailed information
- ✅ Upload project documentation (PDF)
- ✅ Track project status (pending, approved, rejected)
- ✅ View project analytics and views
- ✅ Update project information

### For Supervisors
- ✅ Review submitted projects
- ✅ Approve or reject projects with feedback
- ✅ View projects by status
- ✅ Access project details and documentation

### For Administrators
- ✅ User management and role assignment
- ✅ Analytics dashboard with platform statistics
- ✅ Monitor all projects and users
- ✅ View trending technologies and categories

### For Public Visitors
- ✅ Browse public gallery of approved projects
- ✅ Filter projects by faculty, category, year, and technologies
- ✅ Search projects by keywords
- ✅ View detailed project information
- ✅ Access project GitHub repositories and demos

## Tech Stack

### Frontend
- **React 19** - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **Lucide React** - Icons
- **Vite** - Build tool

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database
- **Sequelize** - ORM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Multer** - File uploads
- **Joi** - Validation

## Project Structure

```
ucu-innovators-hub/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuration files
│   │   ├── controllers/     # Request handlers
│   │   ├── middleware/      # Custom middleware
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Utility functions
│   │   └── validators/      # Input validation
│   ├── uploads/             # Uploaded files
│   ├── .env                 # Environment variables
│   ├── package.json
│   └── server.js            # Entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   ├── auth/
│   │   │   ├── common/
│   │   │   ├── dashboard/
│   │   │   └── projects/
│   │   ├── context/         # React context
│   │   ├── hooks/           # Custom hooks
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── utils/           # Utility functions
│   │   ├── App.jsx          # Root component
│   │   ├── App.css          # Global styles
│   │   └── main.jsx         # Entry point
│   ├── package.json
│   └── vite.config.js
│
└── docs/                    # Project documentation
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
```env
# Server
PORT=5000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=ucu_innovators_hub

# JWT
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=24h

# Client
CLIENT_URL=http://localhost:5173
```

5. Create the database:
```sql
CREATE DATABASE ucu_innovators_hub;
```

6. Run database migrations and seed data:
```bash
node src/utils/seed.js
```

7. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Projects
- `GET /api/projects` - Get all projects (with filters)
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get project by ID
- `PATCH /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `PATCH /api/projects/:id/status` - Update project status (approve/reject)
- `GET /api/projects/user/my-projects` - Get user's projects
- `GET /api/projects/review/pending` - Get pending projects

### Users
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get user by ID
- `PATCH /api/users/:id` - Update user profile
- `PATCH /api/users/:id/password` - Update password
- `PATCH /api/users/:id/role` - Update user role (Admin)
- `DELETE /api/users/:id` - Delete user (Admin)
- `GET /api/users/:id/stats` - Get user statistics

### Comments
- `POST /api/comments/project/:projectId` - Add comment
- `GET /api/comments/project/:projectId` - Get project comments
- `PATCH /api/comments/:id` - Update comment
- `DELETE /api/comments/:id` - Delete comment
- `GET /api/comments/my-comments` - Get user's comments

### Analytics
- `GET /api/analytics/overview` - Dashboard overview
- `GET /api/analytics/projects-by-faculty` - Projects by faculty
- `GET /api/analytics/projects-by-category` - Projects by category
- `GET /api/analytics/trending-technologies` - Trending technologies
- `GET /api/analytics/top-innovators` - Top innovators
- `GET /api/analytics/projects-timeline` - Projects timeline
- `GET /api/analytics/recent-activity` - Recent activity feed

### Metadata
- `GET /api/categories` - Get all categories
- `GET /api/faculties` - Get all faculties
- `GET /api/technologies` - Get all technologies

## Default Users (After Seeding)

For testing purposes, the following default users are created:

| Email | Password | Role |
|-------|----------|------|
| admin@ucu.ac.ug | admin123 | admin |
| supervisor@ucu.ac.ug | super123 | supervisor |
| student@ucu.ac.ug | student123 | student |

**Note:** Change these passwords in production!

## Key Features Implementation

### Authentication & Authorization
- JWT-based authentication with token expiration
- Role-based access control (RBAC): student, supervisor, admin
- Protected routes on both frontend and backend
- Password hashing with bcryptjs

### File Upload
- PDF document upload for projects
- File size validation (max 10MB)
- File type validation
- Secure file storage

### Search & Filtering
- Full-text search across project titles and descriptions
- Filter by category, faculty, year, status
- Technology-based filtering
- Optimized database queries

### Analytics Dashboard
- Real-time statistics
- Project distribution by faculty and category
- Trending technologies visualization
- Top innovators leaderboard
- Activity timeline

## Development Guidelines

### Code Style
- Use ES6+ features
- Follow component-based architecture
- Keep components small and focused
- Use meaningful variable names
- Add comments for complex logic

### Git Workflow
1. Create feature branches from `main`
2. Make atomic commits with clear messages
3. Test before committing
4. Create pull requests for review
5. Merge after approval

### Testing
```bash
# Backend
npm test

# Frontend
npm test
```

## Troubleshooting

### Common Issues

**Database Connection Error:**
- Verify MySQL is running
- Check database credentials in `.env`
- Ensure database exists

**Port Already in Use:**
- Change PORT in backend `.env`
- Update API_URL in frontend

**File Upload Failing:**
- Check `uploads/` directory exists
- Verify file size is under 10MB
- Ensure file is PDF format

## Future Enhancements

- [ ] Email notifications for project status changes
- [ ] Real-time chat between students and supervisors
- [ ] Mobile native applications (iOS/Android)
- [ ] Advanced analytics with charts (using Recharts)
- [ ] Project versioning and history
- [ ] Export reports as PDF
- [ ] Multi-language support
- [ ] Integration with LinkedIn and social media
- [ ] Video upload support
- [ ] Advanced search with Elasticsearch

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please contact:
- Email: innovators@ucu.ac.ug
- Website: https://ucu.ac.ug

## Acknowledgments

- Uganda Christian University
- All contributing students and faculty members
- Open source community

---

**Built with ❤️ by UCU Students**
