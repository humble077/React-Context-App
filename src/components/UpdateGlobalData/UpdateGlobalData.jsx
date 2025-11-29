import { useContext } from 'react';
import { UserContext } from '../../context/UserContext';

// Component that displays user data
const UserDisplay = () => {
  const { user } = useContext(UserContext);

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: 'var(--card-bg, #fff)', 
      borderRadius: '8px',
      marginBottom: '20px',
      border: '1px solid var(--border-color, #ddd)'
    }}>
      <h3>User Display Component</h3>
      {user ? (
        <div>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      ) : (
        <p style={{ color: '#999' }}>No user data available</p>
      )}
    </div>
  );
};

// Component that updates user data
const UpdateUserButton = () => {
  const { user, updateUser } = useContext(UserContext);

  const handleUpdate = () => {
    if (user) {
      updateUser({
        name: `Updated ${user.name} ${Date.now()}`,
        email: `updated${Date.now()}@example.com`,
      });
    }
  };

  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: 'var(--card-bg, #fff)', 
      borderRadius: '8px',
      marginBottom: '20px',
      border: '1px solid var(--border-color, #ddd)'
    }}>
      <h3>Update User Component</h3>
      <button
        onClick={handleUpdate}
        disabled={!user}
        style={{
          padding: '10px 20px',
          backgroundColor: user ? '#4ecdc4' : '#ccc',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: user ? 'pointer' : 'not-allowed',
          fontSize: '16px'
        }}
      >
        Update Global User Data
      </button>
      <p style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
        Click to update user data. Notice how both components update automatically!
      </p>
    </div>
  );
};

// Main Update Global Data Component
const UpdateGlobalData = () => {
  return (
    <div style={{ padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px', marginBottom: '30px' }}>
      <h2 style={{ color: '#333', marginBottom: '20px' }}>
        Update Global Data Example
      </h2>
      <div style={{ backgroundColor: '#fff', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
        <p style={{ lineHeight: '1.6', color: '#555' }}>
          This demonstrates how updating global context data automatically updates all components
          that consume that context, without prop drilling or manual state synchronization.
        </p>
      </div>
      <UpdateUserButton />
      <UserDisplay />
      <div style={{ 
        backgroundColor: '#e7f3ff', 
        padding: '15px', 
        borderRadius: '5px',
        marginTop: '20px'
      }}>
        <p style={{ margin: 0, color: '#0066cc' }}>
          <strong>Tip:</strong> Both components are using the same context. When you click the update button,
          both components will automatically re-render with the new data!
        </p>
      </div>
    </div>
  );
};

export default UpdateGlobalData;

