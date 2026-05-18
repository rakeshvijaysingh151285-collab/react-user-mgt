# React Hooks Guide - User Management Application

This guide explains all React hooks used in the User Management application with examples and best practices.

## Core Hooks Used

### 1. useState Hook

**Purpose:** Manage local component state

**Syntax:**
```javascript
const [state, setState] = useState(initialValue);
```

**Examples in the App:**

**Login Component:**
```javascript
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [formError, setFormError] = useState('');
```

**UserList Component:**
```javascript
const [searchQuery, setSearchQuery] = useState('');
const [currentPage, setCurrentPage] = useState(1);
const [deleteConfirm, setDeleteConfirm] = useState(null);
```

**CreateUser Component:**
```javascript
const [formData, setFormData] = useState({
  name: '',
  email: '',
  phone: '',
  password: '',
  password_confirmation: '',
  bio: '',
  avatar: null,
});
```

**Key Points:**
- Use object state for complex data
- Update state immutably using spread operator
- Multiple useState calls for different state values

---

### 2. useEffect Hook

**Purpose:** Side effects and lifecycle management

**Syntax:**
```javascript
useEffect(() => {
  // Side effect code
  return () => {
    // Cleanup function (optional)
  };
}, [dependencies]);
```

**Examples in the App:**

**EditUser - Load User on Mount:**
```javascript
useEffect(() => {
  const loadUser = async () => {
    try {
      await fetchUserById(id);
    } catch (err) {
      setFormError('Error loading user');
    }
  };
  loadUser();
}, [id, fetchUserById]);
```

**EditUser - Update Form When User Changes:**
```javascript
useEffect(() => {
  if (selectedUser) {
    setFormData({
      name: selectedUser.name,
      email: selectedUser.email,
      phone: selectedUser.phone || '',
      bio: selectedUser.bio || '',
      password: '',
      password_confirmation: '',
      avatar: null,
    });
  }
}, [selectedUser]);
```

**UserList - Fetch Users on Page Change:**
```javascript
useEffect(() => {
  fetchUsers(currentPage, 15);
}, [currentPage, fetchUsers]);
```

**Key Points:**
- Empty dependency array [] - runs only on mount
- Dependency array with values - runs when dependencies change
- No dependency array - runs after every render
- Always include all dependencies to avoid bugs

---

### 3. useContext Hook

**Purpose:** Consume context values from providers

**Syntax:**
```javascript
const contextValue = useContext(ContextName);
```

**Examples in the App:**

**In Login Component:**
```javascript
const { login, loading, error, setError } = useAuth();
```

**In UserList Component:**
```javascript
const { logout } = useAuth();
const { users, loading, error, fetchUsers, deleteUser, pagination } = useUser();
```

**In CreateUser Component:**
```javascript
const { createUser, loading, error, setError } = useUser();
```

**Key Points:**
- Must be inside a component wrapped by the provider
- Cannot be conditionally called
- Use custom hooks (useAuth, useUser) for cleaner code

---

### 4. useCallback Hook

**Purpose:** Memoize functions to prevent unnecessary re-renders

**Syntax:**
```javascript
const memoizedFunction = useCallback(() => {
  // Function code
}, [dependencies]);
```

**Examples in the App:**

**In AuthContext:**
```javascript
const login = useCallback(async (email, password) => {
  try {
    setLoading(true);
    const response = await userAPI.login(email, password);
    const { data } = response.data;
    localStorage.setItem('access_token', data.access_token);
    setToken(data.access_token);
    setUser(data.user);
    setIsAuthenticated(true);
    return data;
  } catch (err) {
    const errorMessage = err.response?.data?.message || err.message;
    setError(errorMessage);
    throw err;
  } finally {
    setLoading(false);
  }
}, []);
```

**In UserContext:**
```javascript
const fetchUsers = useCallback(async (page = 1, perPage = 15) => {
  try {
    setLoading(true);
    setError(null);
    const response = await userAPI.getAllUsers(page, perPage);
    setUsers(response.data.data);
    setPagination(response.data.pagination);
    return response.data;
  } catch (err) {
    const errorMessage = err.response?.data?.message || err.message;
    setError(errorMessage);
    throw err;
  } finally {
    setLoading(false);
  }
}, []);
```

**Key Points:**
- Used in context providers for stable function references
- Prevents infinite loops in useEffect dependencies
- Always include all dependencies

---

### 5. useNavigate Hook

**Purpose:** Programmatic navigation with React Router

**Syntax:**
```javascript
const navigate = useNavigate();
navigate('/path');
navigate(-1); // Go back
```

**Examples in the App:**

**In Login Component:**
```javascript
const navigate = useNavigate();
// After successful login:
navigate('/users');
```

**In CreateUser Component:**
```javascript
const navigate = useNavigate();
// After successful creation:
setTimeout(() => navigate('/users'), 2000);

// On cancel:
onClick={() => navigate('/users')}
```

**In UserList Component:**
```javascript
const navigate = useNavigate();
const handleLogout = async () => {
  await logout();
  navigate('/login');
};
```

**Key Points:**
- Cannot be used outside of Router component
- Use for programmatic navigation after actions
- Can use route params with hooks

---

### 6. useParams Hook

**Purpose:** Extract parameters from URL

**Syntax:**
```javascript
const { paramName } = useParams();
```

**Examples in the App:**

**In EditUser Component:**
```javascript
const { id } = useParams();
// Then fetch user with: fetchUserById(id)
```

**Key Points:**
- Route must have parameter defined: `/users/:id`
- Returns object with all route parameters
- Must be inside Router

---

## Custom Hooks

### useApi Hook

**Location:** `src/services/api.js`

**Purpose:** Manage API calls with loading and error states

**Syntax:**
```javascript
export const useApi = (apiCall) => {
  const [data, setData] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  const execute = useCallback(async (...args) => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiCall(...args);
      setData(response.data);
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [apiCall]);

  return { data, loading, error, execute };
};
```

**Usage Example:**
```javascript
const { data, loading, error, execute } = useApi(userAPI.getUserById);

const handleFetch = async (id) => {
  const user = await execute(id);
  // Use user data
};
```

---

### useAuth Hook

**Location:** `src/context/AuthContext.js`

**Purpose:** Consume authentication context

**Returns:**
```javascript
{
  user: currentUser,
  token: accessToken,
  isAuthenticated: boolean,
  loading: boolean,
  error: errorMessage,
  register: registerFunction,
  login: loginFunction,
  logout: logoutFunction,
  getCurrentUser: getCurrentUserFunction,
  setError: setErrorFunction
}
```

**Usage Example:**
```javascript
function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth();
  
  if (!isAuthenticated) return <Redirect to="/login" />;
  
  return <div>Welcome {user.name}</div>;
}
```

---

### useUser Hook

**Location:** `src/context/UserContext.js`

**Purpose:** Consume user management context

**Returns:**
```javascript
{
  users: usersList,
  selectedUser: currentUser,
  loading: boolean,
  error: errorMessage,
  pagination: paginationObject,
  fetchUsers: function,
  fetchUserById: function,
  createUser: function,
  updateUser: function,
  deleteUser: function,
  searchUsers: function,
  setSelectedUser: function,
  setError: function
}
```

**Usage Example:**
```javascript
function UserListPage() {
  const { users, loading, fetchUsers } = useUser();
  
  useEffect(() => {
    fetchUsers(1, 15);
  }, []);
  
  if (loading) return <div>Loading...</div>;
  
  return <table>{users.map(u => <tr>{u.name}</tr>)}</table>;
}
```

---

## Hooks Best Practices

### 1. Rules of Hooks

✅ Call hooks only at top level of components
❌ Don't call hooks inside loops, conditions, or functions

**Correct:**
```javascript
function MyComponent() {
  const [name, setName] = useState('');
  useEffect(() => {
    // ...
  }, [name]);
}
```

**Incorrect:**
```javascript
function MyComponent() {
  if (someCondition) {
    const [name, setName] = useState('');
  }
}
```

### 2. Dependency Arrays

**Only on Mount:**
```javascript
useEffect(() => {
  // Runs only when component mounts
}, []);
```

**On Value Change:**
```javascript
useEffect(() => {
  // Runs when searchQuery changes
  search(searchQuery);
}, [searchQuery]);
```

**Every Render:**
```javascript
useEffect(() => {
  // Runs after every render
});
```

### 3. Async Operations

**Correct:**
```javascript
useEffect(() => {
  const fetchData = async () => {
    const data = await api.call();
    setData(data);
  };
  fetchData();
}, []);
```

**Incorrect:**
```javascript
useEffect(async () => {
  // Can't make effect async
  const data = await api.call();
  setData(data);
}, []);
```

### 4. Cleanup Functions

```javascript
useEffect(() => {
  const timer = setInterval(() => {
    // Do something
  }, 1000);

  return () => {
    // Cleanup - runs before unmount or dependency change
    clearInterval(timer);
  };
}, []);
```

### 5. Performance Optimization

**Memoize Callbacks:**
```javascript
const handleClick = useCallback(() => {
  doSomething();
}, [dependency]);
```

**Avoid Inline Functions:**
```javascript
// Bad - creates new function every render
<button onClick={() => handleClick()}>Click</button>

// Good - reuses same function
<button onClick={handleClick}>Click</button>
```

---

## Common Patterns

### Form Handling Pattern

```javascript
const [formData, setFormData] = useState({
  name: '',
  email: '',
});

const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData(prev => ({
    ...prev,
    [name]: value
  }));
};

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await api.submit(formData);
    // Success handling
  } catch (err) {
    // Error handling
  }
};
```

### Data Fetching Pattern

```javascript
const [data, setData] = useState(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);

useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await api.getData();
      setData(response);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  fetchData();
}, []);

return loading ? <div>Loading...</div> : <div>{data}</div>;
```

### Modal Pattern

```javascript
const [isOpen, setIsOpen] = useState(false);

return (
  <>
    <button onClick={() => setIsOpen(true)}>Open Modal</button>
    {isOpen && (
      <Modal onClose={() => setIsOpen(false)}>
        Content
      </Modal>
    )}
  </>
);
```

---

## Debugging Hooks

### React DevTools
- Install React DevTools browser extension
- See component state and props
- Track hook calls and dependencies

### Console Logging
```javascript
useEffect(() => {
  console.log('Effect running');
  return () => console.log('Cleanup running');
}, [dependency]);
```

### ESLint Plugin
Install `eslint-plugin-react-hooks` to catch hook mistakes

---

## Performance Tips

1. **Memoize expensive calculations:**
```javascript
const memoizedValue = useMemo(() => {
  return expensiveCalculation();
}, [dependency]);
```

2. **Separate concerns into custom hooks:**
```javascript
function useFetchUser(id) {
  const [user, setUser] = useState(null);
  useEffect(() => {
    fetchUser(id).then(setUser);
  }, [id]);
  return user;
}
```

3. **Use Context wisely:**
```javascript
// Split into multiple contexts to reduce re-renders
const AuthContext = createContext();
const UserContext = createContext();
```

---

## References

- [React Hooks Documentation](https://react.dev/reference/react)
- [useEffect Guide](https://react.dev/reference/react/useEffect)
- [Context API + Hooks](https://react.dev/learn/passing-data-deeply-with-context)
- [Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
