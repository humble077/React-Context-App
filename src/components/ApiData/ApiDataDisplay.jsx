import { useContext } from 'react';
import { UserContext } from '../../context/UserContext';

// Component 1: Navbar showing API user data
export const Navbar = () => {
  const { apiUser, loading, error } = useContext(UserContext);

  return (
    <nav style={{ 
      backgroundColor: 'var(--nav-bg, #333)', 
      color: 'var(--nav-text, #fff)', 
      padding: '15px 20px',
      marginBottom: '20px',
      borderRadius: '8px'
    }}>
      <h3 style={{ margin: 0 }}>Navbar Component</h3>
      {loading && <p style={{ margin: '10px 0 0 0', opacity: 0.8 }}>Loading user data...</p>}
      {error && <p style={{ margin: '10px 0 0 0', color: '#ff6b6b' }}>Error: {error}</p>}
      {apiUser && !loading && (
        <div style={{ marginTop: '10px' }}>
          <p style={{ margin: '5px 0' }}><strong>API User:</strong> {apiUser.name}</p>
          <p style={{ margin: '5px 0' }}><strong>Email:</strong> {apiUser.email}</p>
        </div>
      )}
    </nav>
  );
};

// Component 2: Main content showing API user data
export const ApiDataContent = () => {
  const { apiUser, loading, error, fetchUser } = useContext(UserContext);

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: 'var(--card-bg, #fff)', 
      borderRadius: '8px',
      marginBottom: '20px',
      border: '1px solid var(--border-color, #ddd)'
    }}>
      <h3>API Data Content Component</h3>
      <button 
        onClick={fetchUser}
        style={{
          padding: '10px 20px',
          backgroundColor: '#4ecdc4',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          marginBottom: '15px'
        }}
      >
        Refresh User Data
      </button>
      
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: '#ff6b6b' }}>Error: {error}</p>}
      {apiUser && !loading && (
        <div style={{ marginTop: '15px' }}>
          <h4>User Details from API:</h4>
          <p><strong>ID:</strong> {apiUser.id}</p>
          <p><strong>Name:</strong> {apiUser.name}</p>
          <p><strong>Username:</strong> {apiUser.username}</p>
          <p><strong>Email:</strong> {apiUser.email}</p>
          <p><strong>Phone:</strong> {apiUser.phone}</p>
          <p><strong>Website:</strong> {apiUser.website}</p>
          <div style={{ marginTop: '15px' }}>
            <strong>Address:</strong>
            <p style={{ marginLeft: '20px' }}>
              {apiUser.address?.street}, {apiUser.address?.city}, {apiUser.address?.zipcode}
            </p>
          </div>
          <div style={{ marginTop: '15px' }}>
            <strong>Company:</strong>
            <p style={{ marginLeft: '20px' }}>{apiUser.company?.name}</p>
          </div>
        </div>
      )}
    </div>
  );
};

// Component 3: Footer showing API user data
export const Footer = () => {
  const { apiUser, loading } = useContext(UserContext);

  return (
    <footer style={{ 
      backgroundColor: 'var(--footer-bg, #333)', 
      color: 'var(--footer-text, #fff)', 
      padding: '15px 20px',
      marginTop: '20px',
      borderRadius: '8px'
    }}>
      <h3 style={{ margin: 0 }}>Footer Component</h3>
      {loading && <p style={{ margin: '10px 0 0 0', opacity: 0.8 }}>Loading...</p>}
      {apiUser && !loading && (
        <p style={{ margin: '10px 0 0 0' }}>
          Data fetched from: <strong>jsonplaceholder.typicode.com/users/1</strong>
        </p>
      )}
    </footer>
  );
};

