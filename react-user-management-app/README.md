# React User Management Application

A comprehensive, production-ready React application for user management with CRUD operations, built to consume the Laravel User Management API.

## Features

### Core Features
- ✅ **User CRUD Operations** - Create, Read, Update, Delete users
- ✅ **Authentication** - Login/Register with JWT tokens
- ✅ **User Search** - Search users by name and email
- ✅ **Pagination** - Handle large user lists with pagination
- ✅ **File Upload** - Upload user avatars and manage files
- ✅ **Responsive Design** - Works on desktop and mobile devices

### React Core Functionality
- ✅ **React Hooks** - useState, useEffect, useContext, useCallback, useReducer patterns
- ✅ **Context API** - Global state management for Auth and User data
- ✅ **React Router** - Client-side routing with nested routes
- ✅ **Component Composition** - Reusable component patterns
- ✅ **Error Handling** - Comprehensive error handling and display
- ✅ **Loading States** - Loading indicators for async operations
- ✅ **Custom Hooks** - useApi hook for API calls with loading/error states

## Project Structure

```
react-user-management-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Auth/
│   │   │   ├── Login.js
│   │   │   └── Register.js
│   │   ├── Users/
│   │   │   ├── UserList.js
│   │   │   ├── CreateUser.js
│   │   │   └── EditUser.js
│   │   └── PrivateRoute.js
│   ├── context/
│   │   ├── AuthContext.js
│   │   └── UserContext.js
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Laravel User Management API running locally

### Step 1: Install Dependencies
```bash
cd react-user-management-app
npm install
```

### Step 2: Configure API Endpoint
Edit `src/services/api.js` and update the `API_BASE_URL` if needed:
```javascript
const API_BASE_URL = 'http://localhost:8000/api';
```

### Step 3: Start the Development Server
```bash
npm start
```

The application will open at `http://localhost:3000`

## Usage

### Register a New Account
1. Click on "Register here" link on the login page
2. Fill in the registration form with:
   - Full Name
   - Email
   - Phone (optional)
   - Bio (optional)
   - Avatar (optional)
   - Password (min 8 characters)
3. Click "Create Account"

### Login
1. Navigate to the login page (default on startup)
2. Enter your email and password
3. Click "Login"

### View Users
1. After login, you'll be redirected to the users list
2. View all registered users in a paginated table
3. Use pagination controls to navigate through pages
4. Search users by name or email

### Create a New User (Admin)
1. Click "+ Create User" button on the users list
2. Fill in the user details
3. Click "Create User"

### Edit a User
1. Click "Edit" button on the user row
2. Modify the user information
3. Click "Update User"
4. Leave password fields empty to keep current password

### Delete a User
1. Click "Delete" button on the user row
2. Confirm the deletion in the modal
3. User will be removed from the system

### Logout
1. Click "Logout" button in the top right navigation bar
2. You'll be redirected to the login page

## API Integration

The application integrates with the Laravel User Management API:

### Authentication Endpoints
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user
- `GET /auth/me` - Get current user

### User Endpoints
- `GET /users` - Get all users (with pagination)
- `GET /users/{id}` - Get user by ID
- `POST /users` - Create new user
- `PUT /users/{id}` - Update user
- `DELETE /users/{id}` - Delete user
- `GET /users/search` - Search users

For complete API documentation, see the Laravel API's `API_DOCUMENTATION.md`

## React Hooks Usage

### useState Hook
Used for managing local component state:
```javascript
const [formData, setFormData] = useState({...});
const [loading, setLoading] = useState(false);
```

### useEffect Hook
Used for side effects like fetching data:
```javascript
useEffect(() => {
    fetchUsers(currentPage);
}, [currentPage]);
```

### useContext Hook
Used for consuming context providers:
```javascript
const { user, isAuthenticated, logout } = useAuth();
const { users, loading, fetchUsers } = useUser();
```

### useCallback Hook
Used for memoized callbacks:
```javascript
const handleDelete = useCallback(async (id) => {
    await deleteUser(id);
}, [deleteUser]);
```

## Context API Usage

### AuthContext
Manages authentication state and operations:
- `user` - Current authenticated user
- `token` - JWT access token
- `isAuthenticated` - Authentication status
- `register()` - Register new user
- `login()` - Login user
- `logout()` - Logout user
- `getCurrentUser()` - Fetch current user details

### UserContext
Manages user list and CRUD operations:
- `users` - List of all users
- `selectedUser` - Currently selected user
- `pagination` - Pagination information
- `fetchUsers()` - Fetch all users
- `fetchUserById()` - Fetch single user
- `createUser()` - Create new user
- `updateUser()` - Update user
- `deleteUser()` - Delete user
- `searchUsers()` - Search users

## API Service with Axios

The `src/services/api.js` file includes:
- Axios instance with base URL and headers
- Request interceptor for token authentication
- UserManagementAPI class with all API methods
- useApi custom hook for API calls with loading/error states

### Example API Call
```javascript
const response = await userAPI.getAllUsers(page, perPage);
const data = response.data.data; // User data
const pagination = response.data.pagination; // Pagination info
```

## Styling

The application uses inline CSS styles (no external CSS files) for simplicity. All components have consistent, professional styling with:
- Color scheme: Blue/Green accents on white/gray backgrounds
- Responsive design using flexbox
- Hover effects on interactive elements
- Status badges for user states
- Error and success alerts

## Error Handling

The application includes comprehensive error handling:
- Form validation before submission
- API error messages displayed to users
- Loading states during async operations
- Confirmation modals for destructive actions
- Automatic redirects on authentication errors

## Performance Optimizations

- `useCallback` for memoized functions
- Component composition to prevent unnecessary re-renders
- Lazy loading of user list with pagination
- Token stored in localStorage for persistence
- Axios request/response interceptors

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### API Connection Error
- Ensure Laravel API is running on `http://localhost:8000`
- Check CORS configuration in Laravel API
- Verify API_BASE_URL in `src/services/api.js`

### Login Issues
- Verify credentials are correct
- Check if user account exists
- Ensure password is at least 8 characters

### CORS Error
Add the following to your Laravel API's `.env`:
```
SANCTUM_STATEFUL_DOMAINS=localhost:3000
SESSION_DOMAIN=localhost
```

## Future Enhancements

- Add user profile page
- Implement role-based access control
- Add user groups/teams
- Implement batch operations
- Add activity logs
- Add password reset functionality
- Add two-factor authentication
- Add user import/export features

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please refer to the Laravel User Management API documentation or create an issue in the repository.
