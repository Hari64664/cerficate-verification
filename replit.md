# Certificate Verification System

## Overview
A Node.js Express application for issuing and verifying certificates. The system provides an admin panel to issue certificates and a verification portal for students and verifiers.

## Project Structure
```
├── server.js      # Express server with API endpoints
├── index.html     # Main portal with navigation
├── admin.html     # Admin panel for issuing certificates
├── verify.html    # Certificate verification page
├── script.js      # Frontend JavaScript
├── style.css      # Styling
└── package.json   # Node.js dependencies
```

## Running the Application
The server runs on port 5000 and serves static files from the project root.

**Start command:** `node server.js`

## API Endpoints
- `POST /issue` - Issue a new certificate (Admin)
- `POST /verify` - Verify a certificate by ID

## Dependencies
- express - Web framework
- cors - Cross-origin resource sharing
- multer - File upload handling

## Recent Changes
- 2026-01-04: Configured for Replit environment (0.0.0.0 binding, static file serving)
