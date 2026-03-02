# Learning Management System (LMS)

A full-stack Udemy-like Learning Management System with video resume functionality, auto-next video, and progress tracking.

## Features

✅ User Authentication (Register/Login with JWT)
✅ Course Enrollment System
✅ Video Resume - Videos resume from last watched time
✅ Auto-Next - Automatically loads next video when current finishes
✅ Progress Tracking - Saves progress every 5 seconds
✅ Dashboard with enrolled courses
✅ Clean Udemy-style UI
✅ Responsive Design (Mobile + Desktop)

## Tech Stack

### Backend
- Node.js
- Express.js
- MySQL (mysql2)
- bcrypt (password hashing)
- jsonwebtoken (JWT authentication)
- dotenv (environment variables)
- cors

### Frontend
- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- Axios
- React Player (YouTube embed)

## Prerequisites

- Node.js (v16 or higher)
- MySQL Server
- npm or yarn

## Installation & Setup

### 1. Database Setup

First, create the database and tables:

```bash
# Login to MySQL
mysql -u root -p

# Run the schema file
source server/schema.sql
```

Or manually run the SQL commands from `server/schema.sql`

### 2. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Configure environment variables
# Edit .env file and update with your MySQL credentials:
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=yourpassword
# DB_NAME=lms_db
# JWT_SECRET=supersecretkey
# PORT=5000

# Start the server
npm start
```

Server will run on http://localhost:5000

### 3. Frontend Setup

```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start the development server
npm run dev
```

Frontend will run on http://localhost:3000

## Usage

### 1. Register a New User
- Go to http://localhost:3000/register
- Create an account with name, email, and password

### 2. Login
- Login with your credentials
- You'll be redirected to the dashboard

### 3. Enroll in Courses
- View available courses on the dashboard
- Click "Enroll Now" to enroll in a course

### 4. Watch Videos
- Click "Continue Learning" on enrolled courses
- Select a video from the course page
- Video will resume from where you left off
- Progress is saved every 5 seconds
- When video ends, next video loads automatically

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Courses
- `GET /api/subjects` - Get all subjects
- `GET /api/subjects/:id` - Get subject by ID

### Videos
- `GET /api/videos/section/:sectionId` - Get videos by section
- `GET /api/video/:id` - Get video by ID

### Enrollment
- `POST /api/enroll` - Enroll in a course
- `GET /api/enroll` - Get user's enrollments

### Progress
- `POST /api/progress/save` - Save video progress
- `GET /api/progress/:videoId` - Get video progress

## Database Schema

### Tables
- **users** - User accounts
- **subjects** - Courses
- **sections** - Course sections
- **videos** - Video content
- **enrollments** - User course enrollments
- **video_progress** - Video watch progress

## Courses Included

1. **Python Programming** - 10 videos
2. **Java Programming** - 10 videos
3. **SQL Database** - 10 videos
4. **HTML Web Development** - 10 videos

## Key Features Implementation

### Video Resume
- Progress saved every 5 seconds to database
- On video load, fetches last watched time
- Uses ReactPlayer's `seekTo()` to resume

### Auto-Next
- Detects video end with `onEnded` event
- Marks video as completed
- Fetches next video using `order_index`
- Automatically redirects to next video
- Shows "Course Completed" on last video

### Progress Tracking
- Unique constraint on (user_id, video_id)
- Stores last_watched time in seconds (FLOAT)
- Completed flag for finished videos
- Updates timestamp on each save

## Project Structure

```
SQL PROJECT/
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── subjectController.js
│   │   ├── videoController.js
│   │   ├── enrollmentController.js
│   │   └── progressController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── subjects.js
│   │   ├── videos.js
│   │   ├── enrollment.js
│   │   └── progress.js
│   ├── .env
│   ├── package.json
│   ├── schema.sql
│   └── server.js
└── client/
    ├── app/
    │   ├── course/
    │   │   └── [id]/
    │   │       └── page.js
    │   ├── dashboard/
    │   │   └── page.js
    │   ├── login/
    │   │   └── page.js
    │   ├── register/
    │   │   └── page.js
    │   ├── video/
    │   │   └── [id]/
    │   │       └── page.js
    │   ├── globals.css
    │   ├── layout.js
    │   └── page.js
    ├── services/
    │   └── api.js
    ├── next.config.js
    ├── package.json
    ├── postcss.config.js
    └── tailwind.config.js
```

## Troubleshooting

### Database Connection Error
- Verify MySQL is running
- Check credentials in `.env` file
- Ensure database `lms_db` exists

### Port Already in Use
- Change PORT in server/.env
- Update API_URL in client/services/api.js

### Video Not Playing
- Check YouTube URL is valid
- Ensure internet connection
- Try different browser

## License

MIT

## Author

Built for learning purposes
