# Installation & Quick Start Guide

## Prerequisites
- Node.js v14+ and npm installed
- Laravel User Management API running on http://localhost:8000
- A modern web browser

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

This will install all required packages:
- react - UI library
- react-dom - React DOM rendering
- react-router-dom - Client-side routing
- axios - HTTP client for API calls

### 2. Configure API Endpoint (if needed)
Open `src/services/api.js` and update the API_BASE_URL if your Laravel API is running on a different port:

```javascript
const API_BASE_URL = 'http://localhost:8000/api';
```

### 3. Start the Development Server
```bash
npm start
```

The application will automatically open in your browser at `http://localhost:3000`

## First Time Usage

### Create Your Account
1. You'll see the login page by default
2. Click "Register here" to create a new account
3. Fill in your details and create an account
4. Login with your credentials

### Create Your First User
1. After login, you'll see an empty user list or existing users
2. Click "+ Create User" button
3. Fill in the user details
4. Click "Create User"

## Key Keyboard Shortcuts & Features

- **Login Page**: Press Enter in the form to submit
- **User List**: 
  - Click "Edit" to modify user information
  - Click "Delete" to remove a user (requires confirmation)
  - Use Search to find users by name or email
  - Navigate pages using pagination controls

## Common Issues & Solutions

### Port 3000 Already in Use
```bash
npm start -- --port 3001
```

### API Connection Error
1. Verify Laravel API is running: `php artisan serve`
2. Check if API is accessible at `http://localhost:8000/api`
3. Ensure CORS is enabled in Laravel API

### CORS Issues
Add to Laravel `.env`:
```
SANCTUM_STATEFUL_DOMAINS=localhost:3000
```

### Clear Browsing Data
If experiencing cache issues, clear localStorage in browser console:
```javascript
localStorage.removeItem('access_token');
location.reload();
```

## File Structure Overview

```
src/
├── App.js                    # Main app component with routing
├── index.js                  # React app entry point
├── components/
│   ├── Auth/                # Authentication components
│   │   ├── Login.js
│   │   └── Register.js
│   ├── Users/               # User management components
│   │   ├── UserList.js
│   │   ├── CreateUser.js
│   │   └── EditUser.js
│   └── PrivateRoute.js      # Protected route component
├── context/                 # React Context for state management
│   ├── AuthContext.js       # Authentication state
│   └── UserContext.js       # User management state
└── services/
    └── api.js               # API client and service
```

## Testing the Application

### Test Scenario 1: Create and Manage Users
1. Login with test credentials
2. Click "+ Create User"
3. Fill form with: Name, Email, Password
4. Click "Create User"
5. Verify user appears in list

### Test Scenario 2: Edit User
1. Click "Edit" on any user
2. Modify information (name, email, phone, bio)
3. Click "Update User"
4. Verify changes in list

### Test Scenario 3: Delete User
1. Click "Delete" on any user
2. Confirm deletion in modal
3. Verify user is removed from list

### Test Scenario 4: Search Users
1. Enter name/email in search box
2. Click "Search"
3. Verify filtered results appear
4. Clear search to see all users

## Environment Variables

Create a `.env` file if you need to customize settings:
```
REACT_APP_API_URL=http://localhost:8000/api
```

Then access it in your code:
```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL;
```

## Available Scripts

### `npm start`
Runs the app in development mode at http://localhost:3000

### `npm build`
Builds the app for production in the `build` folder

### `npm test`
Runs the test suite (requires test files)

## Next Steps

1. Explore the codebase to understand React patterns
2. Review the Context API implementation for state management
3. Check API service layer for axios integration
4. Add more features like user filtering, sorting
5. Implement additional pages or views
6. Add form validation enhancements
7. Implement user roles/permissions
8. Add dark mode toggle

## Resources

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Axios Documentation](https://axios-http.com)
- [Context API Guide](https://react.dev/reference/react/useContext)
- [React Hooks Documentation](https://react.dev/reference/react)

## Support

For detailed API documentation, refer to:
- Laravel API Documentation: `laravel-user-management-api/API_DOCUMENTATION.md`
- Component Documentation: Check JSDoc comments in component files

Enjoy building with React!
