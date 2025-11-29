# React useContext Hook & Context API Project

A comprehensive React application demonstrating the use of Context API and useContext hook to manage global state and solve props drilling problems.

## Project Objectives

This project demonstrates:
- Understanding of props drilling and its problems
- Context API setup and implementation
- Using useContext hook to access global state
- Fetching API data with useEffect and storing in Context
- Updating global state across multiple components
- Building a complete mini project with login/logout functionality
- Bonus features: Theme switching, custom hooks, localStorage persistence

## Project Structure

```
src/
├── context/
│   ├── UserContext.jsx      # User context with login/logout and API data
│   └── ThemeContext.jsx      # Theme context for dark/light mode
├── hooks/
│   └── useAuthContext.js     # Custom hook for UserContext
├── components/
│   ├── PropsDrilling/
│   │   └── PropsDrillingExample.jsx    # Demonstrates props drilling problem
│   ├── ContextExample/
│   │   └── ContextExample.jsx          # Shows Context API solution
│   ├── ApiData/
│   │   └── ApiDataDisplay.jsx          # Navbar, Content, Footer with API data
│   ├── UpdateGlobalData/
│   │   └── UpdateGlobalData.jsx        # Demonstrates global state updates
│   ├── Login/
│   │   └── LoginForm.jsx               # Login form component
│   ├── Profile/
│   │   └── ProfilePage.jsx             # Profile page with logout
│   ├── ThemeToggle/
│   │   └── ThemeToggle.jsx             # Dark/Light theme toggle
│   └── Home/
│       └── HomePage.jsx                 # Main landing page
├── App.jsx                    # Main app component with routing
└── main.jsx                   # App entry point
```

## Getting Started

### Installation

```bash
npm install
```

### Running the Project

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Features Explained

### 1. Props Drilling Example

**What is Props Drilling?**
Props drilling occurs when you pass data (props) through multiple levels of components even though intermediate components don't actually need that data. They just pass it down to child components.

**Problems:**
- Makes code harder to maintain
- Creates unnecessary coupling between components
- Makes refactoring difficult
- Clutters component props with unused data

**Location:** `src/components/PropsDrilling/PropsDrillingExample.jsx`

### 2. Context API Solution

**How useContext Solves Props Drilling:**
With Context API and useContext hook, components can access shared data directly without passing props through intermediate components.

**Benefits:**
- No need to pass props through intermediate components
- Cleaner component code
- Easier to maintain and refactor
- Components only receive what they need
- Global state management made simple

**Location:** `src/components/ContextExample/ContextExample.jsx`

### 3. Context Setup

**UserContext** (`src/context/UserContext.jsx`):
- Manages user authentication state
- Handles login/logout functionality
- Fetches API data from jsonplaceholder.typicode.com
- Persists user data in localStorage
- Provides update functions for global state

**ThemeContext** (`src/context/ThemeContext.jsx`):
- Manages theme state (light/dark)
- Toggles between themes
- Persists theme preference in localStorage
- Updates document attributes for theme styling

### 4. API Data Fetching

The application fetches user data from `https://jsonplaceholder.typicode.com/users/1` using:
- `useEffect` hook to fetch on component mount
- `useState` to store API data in Context
- Data is accessible in multiple components (Navbar, Content, Footer) without props

**Location:** `src/components/ApiData/ApiDataDisplay.jsx`

### 5. Global State Updates

Demonstrates how updating context data automatically updates all consuming components:
- Update button modifies global user data
- Multiple components display the updated data
- No manual state synchronization needed

**Location:** `src/components/UpdateGlobalData/UpdateGlobalData.jsx`

### 6. Mini Project: Login/Profile/Logout

**Features:**
- **Login Form**: Accepts name and email, stores in Context
- **Profile Page**: Displays user data from Context
- **Logout Button**: Clears Context data and redirects to login
- **localStorage**: User data persists across page refreshes

**Routes:**
- `/` - Home page with all examples
- `/login` - Login form
- `/profile` - User profile page

### 7. Bonus Features

**Dark/Light Theme Switch**
- Toggle button in top-right corner
- Theme persists in localStorage
- Smooth transitions between themes

**Custom Hook: useAuthContext()**
- Wrapper around useContext for UserContext
- Provides error handling if used outside provider
- Location: `src/hooks/useAuthContext.js`

**Multiple Contexts**
- UserContext for authentication and user data
- ThemeContext for theme management
- Both used simultaneously in the app

**API Data in Navbar & Footer**
- Navbar displays API user data
- Footer shows API source information
- Both access data directly from Context

## Key Concepts

### Context API Pattern

```jsx
// 1. Create Context
const UserContext = createContext();

// 2. Create Provider Component
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  
  const value = { user, setUser };
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

// 3. Wrap App with Provider
<UserProvider>
  <App />
</UserProvider>

// 4. Use in Components
const { user } = useContext(UserContext);
```

### Custom Hook Pattern

```jsx
export const useAuthContext = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useAuthContext must be used within UserProvider');
  }
  return context;
};
```

## Screenshots

The application includes:
- Props drilling demonstration
- Context API solution
- API data fetching examples
- Global state update examples
- Login/Profile functionality
- Dark/Light theme toggle

## Technologies Used

- React 19.2.0
- React Router DOM 6.x
- Vite 7.x
- Context API
- Hooks (useState, useEffect, useContext)

## Submission Requirements

- GitHub Repository Link  
- Working App (run `npm run dev`)  
- Explanation: How useContext solved props drilling  
- Code files: context + provider + consumer components  

## Learning Outcomes

After completing this project, you will understand:
1. The problem of props drilling and when it occurs
2. How to set up and use Context API
3. How to use useContext hook effectively
4. How to fetch and store API data in Context
5. How to update global state and see changes across components
6. How to build a complete authentication flow with Context
7. How to implement theme switching with Context
8. How to create custom hooks for better code organization

## License

This project is for educational purposes.

---

**Built with React Context API**
