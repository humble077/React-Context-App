import { useState } from 'react';
import { useContext } from 'react';
import { UserContext } from '../../context/UserContext';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const { login, user } = useContext(UserContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim() && email.trim()) {
      login(name, email);
      navigate('/profile');
    } else {
      alert('Please fill in all fields');
    }
  };

  // If user is already logged in, redirect to profile
  if (user) {
    navigate('/profile');
    return null;
  }

  return (
    <div style={{
      maxWidth: '500px',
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
        Login Form
      </h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '20px' }}>
          <label 
            htmlFor="name"
            style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: 'bold',
              color: 'var(--text-color, #333)'
            }}
          >
            Name:
          </label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              fontSize: '16px',
              border: '2px solid var(--border-color, #ddd)',
              borderRadius: '6px',
              boxSizing: 'border-box',
              backgroundColor: 'var(--input-bg, #fff)',
              color: 'var(--text-color, #333)'
            }}
            placeholder="Enter your name"
            required
          />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label 
            htmlFor="email"
            style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: 'bold',
              color: 'var(--text-color, #333)'
            }}
          >
            Email:
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              fontSize: '16px',
              border: '2px solid var(--border-color, #ddd)',
              borderRadius: '6px',
              boxSizing: 'border-box',
              backgroundColor: 'var(--input-bg, #fff)',
              color: 'var(--text-color, #333)'
            }}
            placeholder="Enter your email"
            required
          />
        </div>
        <button
          type="submit"
          style={{
            width: '100%',
            padding: '12px',
            fontSize: '18px',
            fontWeight: 'bold',
            backgroundColor: '#4ecdc4',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#45b8b0'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#4ecdc4'}
        >
          Login
        </button>
      </form>
      <div style={{
        marginTop: '20px',
        padding: '15px',
        backgroundColor: 'var(--info-bg, #e7f3ff)',
        borderRadius: '6px',
        fontSize: '14px',
        color: 'var(--info-text, #0066cc)'
      }}>
        <p style={{ margin: 0 }}>
          <strong>Info:</strong> User data will be stored in Context and localStorage.
        </p>
      </div>
    </div>
  );
};

export default LoginForm;

