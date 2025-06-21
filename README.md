# File Upload

A Node.js application for handling file uploads with Cloudinary integration and email notifications.

## Features

- File upload functionality using Express File Upload
- Cloud storage integration with Cloudinary
- Email notifications via Nodemailer
- MongoDB database for file metadata storage
- RESTful API endpoints

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Cloudinary** - Cloud storage for files
- **Nodemailer** - Email service
- **Express File Upload** - Middleware for handling file uploads

## Prerequisites

- Node.js (v14 or higher)
- MongoDB
- Cloudinary account
- Email service credentials

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Raaghav-09/File-Upload.git
cd File-Upload
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory with the following variables:
```env
PORT=3000
MONGODB_URL=your_mongodb_connection_string
CLOUD_NAME=your_cloudinary_cloud_name
API_KEY=your_cloudinary_api_key
API_SECRET=your_cloudinary_api_secret
MAIL_HOST=your_mail_host
MAIL_USER=your_mail_user
MAIL_PASS=your_mail_password
```

## Usage

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on the specified PORT (default: 3000).

## API Endpoints

Base URL: `http://localhost:3000/api/v1/upload`

- File upload endpoints available through the upload router

## Project Structure

```
├── config/
│   ├── cloudinary.js    # Cloudinary configuration
│   └── database.js      # MongoDB connection
├── controllers/
│   ├── fileUpload.js    # Upload logic
│   └── Files/           # Uploaded files storage
├── models/
│   └── File.js          # File schema
├── routes/
│   └── FileUpload.js    # API routes
├── index.js             # Entry point
├── package.json         # Dependencies
└── .env                 # Environment variables
```

## Author

Raghav

## License

ISC
