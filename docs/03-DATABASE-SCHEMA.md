# Database Schema & ER Diagram - UCU Innovators Hub

## Entity-Relationship Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        UCU INNOVATORS HUB                                │
│                       DATABASE SCHEMA (ER DIAGRAM)                       │
└─────────────────────────────────────────────────────────────────────────┘

┌──────────────────────────┐
│        USERS             │
├──────────────────────────┤
│ PK id                    │
│    email (unique)        │
│    password_hash         │
│    first_name            │
│    last_name             │
│    role (enum)           │  ─────────────┐
│    faculty_id  (FK)      │───────┐       │
│    department            │       │       │
│    student_id (nullable) │       │       │
│    profile_image         │       │       │
│    bio                   │       │       │
│    is_active             │       │       │
│    created_at            │       │       │
│    updated_at            │       │       │
└──────────────────────────┘       │       │
        │                          │       │
        │ 1                        │       │
        │                          │       │
        │ *                        │       │
        ▼                          │       │
┌──────────────────────────┐       │       │
│       PROJECTS           │       │       │
├──────────────────────────┤       │       │
│ PK id                    │       │       │
│ FK user_id               │───────┘       │
│ FK category_id           │───────┐       │
│ FK faculty_id            │───────│───────┘
│    title                 │       │
│    description           │       │
│    github_link           │       │
│    live_demo_link        │       │
│    document_path         │       │
│    year                  │       │
│    status (enum)         │       │
│    rejection_reason      │       │
│ FK approved_by (FK:Users)│───────│───────────────┐
│    approved_at           │       │               │
│    view_count            │       │               │
│    created_at            │       │               │
│    updated_at            │       │               │
└──────────────────────────┘       │               │
        │                          │               │
        │ 1                        │               │
        │                          │               │
        │ *                        │               │
        ▼                          │               │
┌──────────────────────────┐       │               │
│  PROJECT_TECHNOLOGIES    │       │               │
├──────────────────────────┤       │               │
│ PK id                    │       │               │
│ FK project_id            │───────┘               │
│ FK technology_id         │───────┐               │
│    created_at            │       │               │
└──────────────────────────┘       │               │
                                   │               │
        ┌──────────────────────────┘               │
        │                                          │
        │ *                                        │
        │                                          │
        │ 1                                        │
        ▼                                          │
┌──────────────────────────┐                       │
│     TECHNOLOGIES         │                       │
├──────────────────────────┤                       │
│ PK id                    │                       │
│    name (unique)         │                       │
│    category              │                       │
│    usage_count           │                       │
│    created_at            │                       │
└──────────────────────────┘                       │
                                                   │
┌──────────────────────────┐                       │
│       COMMENTS           │                       │
├──────────────────────────┤                       │
│ PK id                    │                       │
│ FK project_id            │───────────────────────┘
│ FK user_id               │───────────────────┐
│    content               │                   │
│    created_at            │                   │
│    updated_at            │                   │
└──────────────────────────┘                   │
                                               │
┌──────────────────────────┐                   │
│      CATEGORIES          │                   │
├──────────────────────────┤                   │
│ PK id                    │                   │
│    name (unique)         │                   │
│    description           │                   │
│    icon                  │                   │
│    created_at            │                   │
└──────────────────────────┘                   │
                                               │
┌──────────────────────────┐                   │
│       FACULTIES          │                   │
├──────────────────────────┤                   │
│ PK id                    │◄──────────────────┘
│    name (unique)         │
│    abbreviation          │
│    description           │
│    created_at            │
└──────────────────────────┘


RELATIONSHIPS:
═════════════
• Users (1) ─────── (*) Projects       : One user can have many projects
• Users (1) ─────── (*) Comments       : One user can make many comments
• Projects (1) ───── (*) Comments      : One project can have many comments
• Projects (*) ───── (*) Technologies  : Many-to-many (via PROJECT_TECHNOLOGIES)
• Categories (1) ─── (*) Projects      : One category has many projects
• Faculties (1) ──── (*) Projects      : One faculty has many projects
• Faculties (1) ──── (*) Users         : One faculty has many users
• Users (Supervisor) ─── (*) Projects  : Supervisor approves projects
```

## Detailed Table Specifications

### 1. USERS Table

Stores all user accounts (students, supervisors, administrators).

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT | Unique user identifier |
| email | VARCHAR(255) | UNIQUE, NOT NULL | User email (used for login) |
| password_hash | VARCHAR(255) | NOT NULL | Bcrypt hashed password |
| first_name | VARCHAR(100) | NOT NULL | User's first name |
| last_name | VARCHAR(100) | NOT NULL | User's last name |
| role | ENUM | NOT NULL | 'student', 'supervisor', 'admin' |
| faculty_id | INTEGER | FOREIGN KEY (faculties.id) | Reference to faculty |
| department | VARCHAR(100) | NULLABLE | Department name |
| student_id | VARCHAR(50) | NULLABLE, UNIQUE | University student ID |
| profile_image | VARCHAR(255) | NULLABLE | Path to profile image |
| bio | TEXT | NULLABLE | User biography |
| is_active | BOOLEAN | DEFAULT TRUE | Account status |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Account creation date |
| updated_at | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP | Last update date |

**Indexes:**
- PRIMARY KEY on `id`
- UNIQUE INDEX on `email`
- INDEX on `role` (for role-based queries)
- INDEX on `faculty_id` (for faculty-based queries)

### 2. PROJECTS Table

Stores all project submissions.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT | Unique project identifier |
| user_id | INTEGER | FOREIGN KEY (users.id), NOT NULL | Project owner (student) |
| category_id | INTEGER | FOREIGN KEY (categories.id) | Project category |
| faculty_id | INTEGER | FOREIGN KEY (faculties.id) | Faculty of submitter |
| title | VARCHAR(255) | NOT NULL | Project title |
| description | TEXT | NOT NULL | Detailed project description |
| github_link | VARCHAR(255) | NULLABLE | GitHub repository URL |
| live_demo_link | VARCHAR(255) | NULLABLE | Live demo URL |
| document_path | VARCHAR(255) | NULLABLE | Path to uploaded PDF |
| year | INTEGER | NOT NULL | Year of submission |
| status | ENUM | DEFAULT 'pending' | 'pending', 'approved', 'rejected' |
| rejection_reason | TEXT | NULLABLE | Reason for rejection |
| approved_by | INTEGER | FOREIGN KEY (users.id), NULLABLE | Supervisor who approved |
| approved_at | TIMESTAMP | NULLABLE | Approval timestamp |
| view_count | INTEGER | DEFAULT 0 | Number of views |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Submission date |
| updated_at | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP | Last update date |

**Indexes:**
- PRIMARY KEY on `id`
- INDEX on `user_id` (for user's projects)
- INDEX on `status` (for filtering by status)
- INDEX on `faculty_id` (for faculty statistics)
- INDEX on `category_id` (for category filtering)
- INDEX on `year` (for year-based queries)
- FULLTEXT INDEX on `title, description` (for search)

### 3. CATEGORIES Table

Predefined project categories.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT | Unique category identifier |
| name | VARCHAR(100) | UNIQUE, NOT NULL | Category name |
| description | TEXT | NULLABLE | Category description |
| icon | VARCHAR(50) | NULLABLE | Icon identifier |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Creation date |

**Sample Data:**
- Web Development
- Mobile Applications
- Machine Learning / AI
- IoT & Embedded Systems
- Data Science & Analytics
- Cybersecurity
- Blockchain
- Game Development
- Desktop Applications
- Research & Innovation

### 4. FACULTIES Table

University faculties.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT | Unique faculty identifier |
| name | VARCHAR(255) | UNIQUE, NOT NULL | Full faculty name |
| abbreviation | VARCHAR(20) | NULLABLE | Faculty abbreviation |
| description | TEXT | NULLABLE | Faculty description |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Creation date |

**Sample Data:**
- Faculty of Engineering, Design and Technology (FEDT)
- Faculty of Business and Administration (FBA)
- Faculty of Science and Technology (FST)
- Faculty of Social Sciences (FSS)
- Faculty of Law (FL)

### 5. TECHNOLOGIES Table

Technologies/tech stack used in projects.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT | Unique technology identifier |
| name | VARCHAR(100) | UNIQUE, NOT NULL | Technology name |
| category | VARCHAR(50) | NULLABLE | Tech category (frontend, backend, etc.) |
| usage_count | INTEGER | DEFAULT 0 | Number of projects using this |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Creation date |

**Sample Data:**
- React
- Node.js
- Python
- Java
- Flutter
- MongoDB
- PostgreSQL
- TensorFlow
- Docker

**Tech Categories:**
- Frontend
- Backend
- Database
- Mobile
- DevOps
- ML/AI

### 6. PROJECT_TECHNOLOGIES Table

Junction table for many-to-many relationship between projects and technologies.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT | Unique identifier |
| project_id | INTEGER | FOREIGN KEY (projects.id), NOT NULL | Reference to project |
| technology_id | INTEGER | FOREIGN KEY (technologies.id), NOT NULL | Reference to technology |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Association date |

**Indexes:**
- PRIMARY KEY on `id`
- UNIQUE INDEX on `(project_id, technology_id)` (prevent duplicates)
- INDEX on `project_id`
- INDEX on `technology_id`

### 7. COMMENTS Table

User feedback and comments on projects.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | INTEGER | PRIMARY KEY, AUTO_INCREMENT | Unique comment identifier |
| project_id | INTEGER | FOREIGN KEY (projects.id), NOT NULL | Project being commented on |
| user_id | INTEGER | FOREIGN KEY (users.id), NOT NULL | Comment author |
| content | TEXT | NOT NULL | Comment text |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Comment date |
| updated_at | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP | Last edit date |

**Indexes:**
- PRIMARY KEY on `id`
- INDEX on `project_id` (for fetching project comments)
- INDEX on `user_id` (for user's comments)

## Enum Definitions

### User Roles
```sql
ENUM('student', 'supervisor', 'admin')
```
- **student**: Can submit and manage own projects
- **supervisor**: Can review and approve projects
- **admin**: Full system access including user management

### Project Status
```sql
ENUM('pending', 'approved', 'rejected')
```
- **pending**: Awaiting supervisor review
- **approved**: Approved and visible in public gallery
- **rejected**: Rejected with reason provided

## Database Constraints & Rules

### Referential Integrity
1. When a user is deleted, their projects should be retained but marked as "orphaned" (SET NULL or keep reference)
2. When a project is deleted, all associated comments should be deleted (CASCADE)
3. When a project is deleted, all technology associations should be deleted (CASCADE)

### Business Rules
1. Only users with role 'student' can create projects
2. Only users with role 'supervisor' or 'admin' can approve/reject projects
3. Users can only edit their own projects (unless admin)
4. Projects must belong to a valid category and faculty
5. A project can have 0 to many technologies
6. Email addresses must be unique across all users
7. Student IDs (if provided) must be unique

## SQL Schema Creation Script

```sql
-- Create Faculties Table
CREATE TABLE faculties (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL,
    abbreviation VARCHAR(20),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Categories Table
CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    icon VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Users Table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role ENUM('student', 'supervisor', 'admin') NOT NULL,
    faculty_id INT,
    department VARCHAR(100),
    student_id VARCHAR(50) UNIQUE,
    profile_image VARCHAR(255),
    bio TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (faculty_id) REFERENCES faculties(id) ON DELETE SET NULL,
    INDEX idx_role (role),
    INDEX idx_faculty (faculty_id)
);

-- Create Projects Table
CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    category_id INT,
    faculty_id INT,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    github_link VARCHAR(255),
    live_demo_link VARCHAR(255),
    document_path VARCHAR(255),
    year INT NOT NULL,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    rejection_reason TEXT,
    approved_by INT,
    approved_at TIMESTAMP NULL,
    view_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
    FOREIGN KEY (faculty_id) REFERENCES faculties(id) ON DELETE SET NULL,
    FOREIGN KEY (approved_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user (user_id),
    INDEX idx_status (status),
    INDEX idx_faculty (faculty_id),
    INDEX idx_category (category_id),
    INDEX idx_year (year),
    FULLTEXT idx_search (title, description)
);

-- Create Technologies Table
CREATE TABLE technologies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    category VARCHAR(50),
    usage_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_usage (usage_count DESC)
);

-- Create Project_Technologies Junction Table
CREATE TABLE project_technologies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    technology_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (technology_id) REFERENCES technologies(id) ON DELETE CASCADE,
    UNIQUE KEY unique_project_tech (project_id, technology_id),
    INDEX idx_project (project_id),
    INDEX idx_technology (technology_id)
);

-- Create Comments Table
CREATE TABLE comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    user_id INT NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_project (project_id),
    INDEX idx_user (user_id)
);
```

## Sample Queries

### Get all approved projects with their technologies
```sql
SELECT
    p.*,
    u.first_name, u.last_name,
    c.name as category_name,
    f.name as faculty_name,
    GROUP_CONCAT(t.name) as technologies
FROM projects p
LEFT JOIN users u ON p.user_id = u.id
LEFT JOIN categories c ON p.category_id = c.id
LEFT JOIN faculties f ON p.faculty_id = f.id
LEFT JOIN project_technologies pt ON p.id = pt.project_id
LEFT JOIN technologies t ON pt.technology_id = t.id
WHERE p.status = 'approved'
GROUP BY p.id
ORDER BY p.created_at DESC;
```

### Get project count by faculty
```sql
SELECT
    f.name as faculty_name,
    COUNT(p.id) as project_count,
    SUM(CASE WHEN p.status = 'approved' THEN 1 ELSE 0 END) as approved_count
FROM faculties f
LEFT JOIN projects p ON f.id = p.faculty_id
GROUP BY f.id, f.name
ORDER BY project_count DESC;
```

### Get trending technologies
```sql
SELECT
    t.name,
    t.category,
    COUNT(pt.project_id) as usage_count
FROM technologies t
LEFT JOIN project_technologies pt ON t.id = pt.technology_id
LEFT JOIN projects p ON pt.project_id = p.id
WHERE p.status = 'approved'
GROUP BY t.id, t.name, t.category
ORDER BY usage_count DESC
LIMIT 10;
```

## Database Normalization

The schema follows **Third Normal Form (3NF)**:

1. **First Normal Form (1NF)**
   - All columns contain atomic values
   - Each column contains values of a single type
   - Each column has a unique name

2. **Second Normal Form (2NF)**
   - Meets 1NF requirements
   - All non-key attributes are fully dependent on the primary key

3. **Third Normal Form (3NF)**
   - Meets 2NF requirements
   - No transitive dependencies
   - All attributes are directly dependent on the primary key

## Future Enhancements

1. **Notifications Table**
   - Track user notifications for project approvals, comments, etc.

2. **Project Team Members Table**
   - Support for group projects with multiple contributors

3. **Project Versions Table**
   - Track project updates and versions over time

4. **Audit Log Table**
   - Track all database changes for security and compliance

5. **Favorites/Likes Table**
   - Allow users to bookmark/like projects
