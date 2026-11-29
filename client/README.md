# Internship & Job Listing Portal (MERN)

A full stack web app where users can browse, search, filter and apply for internships/jobs, and admins can manage opportunities and view applications.

## Tech Stack
- **Frontend:** React.js (Vite), React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Other:** JWT (admin auth), Multer (resume upload)

## Features
### User
- View all opportunities
- Search by title, company or location
- Filter by domain
- View opportunity details
- Submit application (with resume upload)
- Application confirmation page

### Admin
- Secure admin login (JWT)
- Add / Edit / Delete opportunities
- View all applications with resumes

### Bonus implemented
- Admin authentication
- Resume upload

## Database Structure
**opportunities**
| Field | Type |
|---|---|
| title | String (required) |
| company | String (required) |
| type | String (Internship / Job) |
| domain | String (required) |
| location | String (required) |
| experience | String |
| description | String (required) |
| applicationLink | String |
| createdAt / updatedAt | Date |

**applications**
| Field | Type |
|---|---|
| opportunity | ObjectId (ref: Opportunity) |
| name | String (required) |
| email | String (required) |
| phone | String (required) |
| coverLetter | String |
| resume | String (file name) |
| createdAt / updatedAt | Date |

## API Endpoints
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /api/auth/login | Public | Admin login |
| GET | /api/opportunities?search=&domain= | Public | List / search / filter |
| GET | /api/opportunities/domains | Public | Unique domains |
| GET | /api/opportunities/:id | Public | Opportunity details |
| POST | /api/opportunities | Admin | Add opportunity |
| PUT | /api/opportunities/:id | Admin | Edit opportunity |
| DELETE | /api/opportunities/:id | Admin | Delete opportunity |
| POST | /api/applications | Public | Submit application |
| GET | /api/applications | Admin | View applications |

## Setup
### Backend
```bash
cd server
npm install
# create .env (see below)
npm run seed   # optional sample data
npm run dev
```
`.env`
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jobportal
JWT_SECRET=your_secret
ADMIN_EMAIL=admin@portal.com
ADMIN_PASSWORD=admin123
```

### Frontend
```bash
cd client
npm install
# create .env with: VITE_API_URL=http://localhost:5000
npm run dev
```
App runs at http://localhost:5173

## Admin Demo Login
- Email: admin@portal.com
- Password: admin123

## Screenshots
(Add screenshots here)

## Author
Your Name