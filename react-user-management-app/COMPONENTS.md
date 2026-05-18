# React User Management - Components Documentation

## Overview
This document provides detailed documentation of all components in the React User Management application.

## Component Structure

### Auth Components

#### Login.js
**Path:** `src/components/Auth/Login.js`

**Purpose:** Handle user authentication

**State Variables:**
- `email` (string) - User's email address
- `password` (string) - User's password
- `formError` (string) - Local form validation errors

**Functions:**
- `handleSubmit(e)` - Process login form submission
  - Validates inputs
  - Calls useAuth().login()
  - Redirects to /users on success

**Context Used:**
- `useAuth()` - For login function and auth state

**Props:** None

**Example Usage:**
```jsx
import Login from './components/Auth/Login';
<Login /> // Add to Route in App.js
```

---

#### Register.js
**Path:** `src/components/Auth/Register.js`

**Purpose:** Handle user registration

**State Variables:**
- `formData` (object) - Contains: name, email, phone, password, password_confirmation, bio, avatar
- `formError` (string) - Form validation errors
- `success` (string) - Success message after registration

**Functions:**
- `handleInputChange(e)` - Update form field on input change
- `handleAvatarChange(e)` - Handle file input for avatar
- `handleSubmit(e)` - Process registration form
  - Validates all required fields
  - Validates password match
  - Calls useAuth().register()
  - Redirects to login on success

**Context Used:**
- `useAuth()` - For register function

**Props:** None

**Example Usage:**
```jsx
<Route path="/register" element={<Register />} />
```

---

### User Management Components

#### UserList.js
**Path:** `src/components/Users/UserList.js`

**Purpose:** Display paginated list of users with CRUD actions

**State Variables:**
- `searchQuery` (string) - Current search input
- `currentPage` (number) - Current pagination page
- `deleteConfirm` (number|null) - ID of user pending deletion

**Functions:**
- `handleSearch(e)` - Execute user search
- `handleDelete(id)` - Delete user after confirmation
- `handleLogout()` - Logout and redirect to login
- `handleNextPage()` - Navigate to next page
- `handlePrevPage()` - Navigate to previous page

**Context Used:**
- `useUser()` - For users data and CRUD operations
- `useAuth()` - For logout function

**Features:**
- Users displayed in table format
- Search functionality with query
- Pagination with prev/next controls
- Edit button for each user
- Delete button with confirmation modal
- Status badge showing user status
- Logout button in navbar

**Props:** None

**Example Usage:**
```jsx
<Route 
  path="/users" 
  element={
    <PrivateRoute>
      <UserList />
    </PrivateRoute>
  } 
/>
```

---

#### CreateUser.js
**Path:** `src/components/Users/CreateUser.js`

**Purpose:** Form component for creating new users

**State Variables:**
- `formData` (object) - Contains: name, email, phone, password, password_confirmation, bio, avatar
- `formError` (string) - Form validation errors
- `success` (string) - Success message

**Functions:**
- `handleInputChange(e)` - Update form field
- `handleAvatarChange(e)` - Handle avatar file selection
- `handleSubmit(e)` - Submit form to create user
  - Validates required fields
  - Validates passwords match
  - Validates minimum password length
  - Calls useUser().createUser()
  - Redirects to users list on success

**Context Used:**
- `useUser()` - For createUser function

**Props:** None

**Example Usage:**
```jsx
<Route 
  path="/users/create" 
  element={
    <PrivateRoute>
      <CreateUser />
    </PrivateRoute>
  } 
/>
```

---

#### EditUser.js
**Path:** `src/components/Users/EditUser.js`

**Purpose:** Form component for editing existing users

**Props:**
- Route params: `id` - User ID from URL

**State Variables:**
- `formData` (object) - Pre-filled with user data
- `formError` (string) - Form validation errors
- `success` (string) - Success message

**Effects:**
- `useEffect` on mount - Fetch user data by ID
- `useEffect` on selectedUser change - Populate form with user data

**Functions:**
- `handleInputChange(e)` - Update form field
- `handleAvatarChange(e)` - Handle new avatar selection
- `handleSubmit(e)` - Submit updated user data
  - Validates required fields
  - Calls useUser().updateUser()
  - Redirects to users list on success

**Context Used:**
- `useUser()` - For fetching and updating user

**Special Features:**
- Pre-populated form with existing user data
- Optional password change (leave blank to keep current)
- Loading state while fetching user

**Example Usage:**
```jsx
<Route 
  path="/users/:id" 
  element={
    <PrivateRoute>
      <EditUser />
    </PrivateRoute>
  } 
/>
```

---

### Utility Components

#### PrivateRoute.js
**Path:** `src/components/PrivateRoute.js`

**Purpose:** Protect routes that require authentication

**Props:**
- `children` (ReactNode) - Component to render if authenticated

**Functionality:**
- Checks `useAuth().isAuthenticated`
- Shows loading state while checking authentication
- Redirects to /login if not authenticated
- Renders children if authenticated

**Example Usage:**
```jsx
<Route 
  path="/users" 
  element={
    <PrivateRoute>
      <UserList />
    </PrivateRoute>
  } 
/>
```

---

## Context Components

### AuthContext Provider
**Path:** `src/context/AuthContext.js`

**Provider Component:** `<AuthProvider>`

**Exported Hook:** `useAuth()`

**Context Values:**
```javascript
{
  user: object,              // Current user data
  token: string,             // JWT access token
  isAuthenticated: boolean,  // Auth status
  loading: boolean,          // Operation loading state
  error: string,             // Error message
  register: function,        // Register new user
  login: function,           // Login user
  logout: function,          // Logout user
  getCurrentUser: function   // Fetch current user
}
```

**Methods:**
- `register(userData)` - Create new user account
- `login(email, password)` - Authenticate user
- `logout()` - End user session
- `getCurrentUser()` - Fetch current user details

**Usage Example:**
```jsx
function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth();
  return <div>{user?.name}</div>;
}
```

---

### UserContext Provider
**Path:** `src/context/UserContext.js`

**Provider Component:** `<UserProvider>`

**Exported Hook:** `useUser()`

**Context Values:**
```javascript
{
  users: array,              // List of users
  selectedUser: object,      // Currently selected user
  loading: boolean,          // Operation loading state
  error: string,             // Error message
  pagination: object,        // Pagination details
  fetchUsers: function,      // Get all users
  fetchUserById: function,   // Get single user
  createUser: function,      // Create new user
  updateUser: function,      // Update user
  deleteUser: function,      // Delete user
  searchUsers: function      // Search users
}
```

**Methods:**
- `fetchUsers(page, perPage)` - Get paginated users list
- `fetchUserById(id)` - Get user details by ID
- `createUser(userData)` - Create new user
- `updateUser(id, userData)` - Update user info
- `deleteUser(id)` - Delete user
- `searchUsers(query, page)` - Search users

**Usage Example:**
```jsx
function MyComponent() {
  const { users, fetchUsers, createUser } = useUser();
  
  useEffect(() => {
    fetchUsers(1, 15);
  }, []);
  
  return <div>{users.map(u => <div>{u.name}</div>)}</div>;
}
```

---

## Component Hierarchy

```
App.js (Router)
├── AuthProvider
│   └── UserProvider
│       ├── Route: /login → Login
│       ├── Route: /register → Register
│       ├── Route: /users → PrivateRoute → UserList
│       ├── Route: /users/create → PrivateRoute → CreateUser
│       └── Route: /users/:id → PrivateRoute → EditUser
```

---

## Props and Data Flow

### UserList Props Flow
```
UserList (uses useUser hook)
  ├── displays users from context
  ├── uses fetchUsers() from context
  ├── uses deleteUser() from context
  ├── renders Edit link → EditUser
  └── renders Create link → CreateUser
```

### CreateUser Props Flow
```
CreateUser (uses useUser hook)
  ├── uses createUser() from context
  └── redirects to /users on success
```

### EditUser Props Flow
```
EditUser (uses useUser hook)
  ├── extracts id from useParams()
  ├── uses fetchUserById(id) from context
  ├── uses updateUser(id, data) from context
  └── redirects to /users on success
```

---

## Form Field Validation

### Login Form
- Email: Required, valid email format
- Password: Required

### Register Form
- Name: Required, max 255 characters
- Email: Required, valid email, must be unique
- Phone: Optional, max 20 characters
- Password: Required, min 8 characters
- Password Confirm: Required, must match password
- Bio: Optional
- Avatar: Optional, image file only

### CreateUser Form
- Same as Register form

### EditUser Form
- Name: Required
- Email: Required, valid email
- Phone: Optional
- Password: Optional (leave blank to keep current)
- Bio: Optional
- Avatar: Optional (for new avatar)

---

## Error Handling

All components include error handling:
1. Form validation before submission
2. Try-catch blocks around API calls
3. Error display to user
4. Loading states during async operations
5. Confirmation modals for destructive actions

---

## Styling

All components use inline CSS styles with:
- Consistent color scheme
- Responsive flexbox layouts
- Hover effects on interactive elements
- Loading and error visual states
- Modal overlays for confirmations

---

## Best Practices Used

1. **Component Composition** - Small, reusable components
2. **State Management** - Centralized via Context API
3. **Hooks** - Modern React hooks (useState, useEffect, useContext, etc.)
4. **Error Handling** - Comprehensive try-catch and validation
5. **User Feedback** - Loading states, error messages, success confirmations
6. **Separation of Concerns** - UI, logic, and API separation
7. **Code Organization** - Logical file structure by feature

---

## Performance Considerations

1. **useCallback** - Memoized functions in context
2. **useContext** - Avoid unnecessary re-renders
3. **Pagination** - Efficient user list loading
4. **Lazy Loading** - Routes load on demand with React Router

---

## Testing Recommendations

### Unit Tests
- Test component rendering
- Test form validation
- Test event handlers
- Test state updates

### Integration Tests
- Test context providers with components
- Test API calls and state updates
- Test navigation flows

### E2E Tests
- Test complete user flows (login → create → edit → delete)
- Test search and pagination
- Test error scenarios

---

## Accessibility Features

- Semantic HTML (form, button, input)
- Proper label associations
- Error messages linked to fields
- Keyboard navigation support
- Focus management

---

## Future Component Enhancements

1. Add user profile view page
2. Add user avatar display in list
3. Add user filtering by status
4. Add bulk operations
5. Add user groups/teams
6. Add activity timeline
7. Add export to CSV
8. Add import from file
9. Add role-based access control
10. Add user activity logs
