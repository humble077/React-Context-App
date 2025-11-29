import { useContext } from 'react';
import { UserContext } from '../../context/UserContext';
import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
  const { user, logout } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div style={{
      maxWidth: '600px',
      margin: '50px auto',
      padding: '30px',
      backgroundColor: 'var(--card-bg, #fff)',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      border: '1px solid var(--border-color, #ddd)'
    }}>
      <h2 style={{ 
        textAlign: 'center', 
        marginBottom: '30px',
        color: 'var(--text-color, #333)'
      }}>
        Profile Page
      </h2>
      
      <div style={{
        padding: '20px',
        backgroundColor: 'var(--profile-bg, #f8f9fa)',
        borderRadius: '8px',
        marginBottom: '20px'
      }}>
        <h3 style={{ 
          marginTop: 0,
          color: 'var(--text-color, #333)'
        }}>
          User Information
        </h3>
        <div style={{ marginTop: '15px' }}>
          <p style={{ 
            margin: '10px 0',
            fontSize: '16px',
            color: 'var(--text-color, #333)'
          }}>
            <strong>Name:</strong> {user.name}
          </p>
          <p style={{ 
            margin: '10px 0',
            fontSize: '16px',
            color: 'var(--text-color, #333)'
          }}>
            <strong>Email:</strong> {user.email}
          </p>
          <p style={{ 
            margin: '10px 0',
            fontSize: '16px',
            color: 'var(--text-color, #333)'
          }}>
            <strong>User ID:</strong> {user.id}
          </p>
        </div>
      </div>

      <button
        onClick={handleLogout}
        style={{
          width: '100%',
          padding: '12px',
          fontSize: '18px',
          fontWeight: 'bold',
          backgroundColor: '#ff6b6b',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          transition: 'background-color 0.3s'
        }}
        onMouseOver={(e) => e.target.style.backgroundColor = '#ee5a5a'}
        onMouseOut={(e) => e.target.style.backgroundColor = '#ff6b6b'}
      >
        Logout
      </button>

      <div style={{
        marginTop: '20px',
        padding: '15px',
        backgroundColor: 'var(--success-bg, #d1f2eb)',
        borderRadius: '6px',
        fontSize: '14px',
        color: 'var(--success-text, #0c5460)'
      }}>
        <p style={{ margin: 0 }}>
          <strong>Success:</strong> This data is loaded from Context API. 
          It persists in localStorage and will be available after page refresh!
        </p>
      </div>
    </div>
  );
};

export default ProfilePage;

