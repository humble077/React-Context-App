import { Link } from 'react-router-dom';
import PropsDrillingExample from '../PropsDrilling/PropsDrillingExample';
import ContextExample from '../ContextExample/ContextExample';
import UpdateGlobalData from '../UpdateGlobalData/UpdateGlobalData';
import { Navbar, ApiDataContent, Footer } from '../ApiData/ApiDataDisplay';

const HomePage = () => {
  return (
    <div style={{ 
      minHeight: '100vh',
      backgroundColor: 'var(--bg-color, #f8f9fa)',
      padding: '20px'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <header style={{ 
          textAlign: 'center', 
          marginBottom: '40px',
          padding: '30px',
          backgroundColor: 'var(--card-bg, #fff)',
          borderRadius: '12px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <h1 style={{ 
            color: 'var(--text-color, #333)',
            marginBottom: '10px'
          }}>
            React useContext Hook & Context API
          </h1>
          <p style={{ 
            fontSize: '18px',
            color: 'var(--text-color, #666)',
            marginBottom: '20px'
          }}>
            Learn how to manage global state and avoid props drilling
          </p>
          <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link 
              to="/login"
              style={{
                padding: '12px 24px',
                backgroundColor: '#4ecdc4',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '6px',
                fontWeight: 'bold',
                transition: 'background-color 0.3s'
              }}
            >
              Try Mini Project (Login)
            </Link>
            <Link 
              to="/profile"
              style={{
                padding: '12px 24px',
                backgroundColor: '#95e1d3',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '6px',
                fontWeight: 'bold',
                transition: 'background-color 0.3s'
              }}
            >
              View Profile
            </Link>
          </div>
        </header>

        <Navbar />

        <PropsDrillingExample />
        
        <ContextExample />

        <UpdateGlobalData />

        <ApiDataContent />

        <Footer />

        <div style={{
          marginTop: '40px',
          padding: '30px',
          backgroundColor: 'var(--card-bg, #fff)',
          borderRadius: '12px',
          border: '1px solid var(--border-color, #ddd)'
        }}>
          <h2 style={{ 
            color: 'var(--text-color, #333)',
            marginBottom: '20px'
          }}>
            Key Concepts Demonstrated
          </h2>
          <ul style={{ 
            lineHeight: '2',
            color: 'var(--text-color, #555)',
            fontSize: '16px'
          }}>
            <li>Props Drilling Problem and Solution</li>
            <li>Context API Setup and Usage</li>
            <li>useContext Hook Implementation</li>
            <li>API Data Fetching with useEffect + Context</li>
            <li>Global State Updates</li>
            <li>Multiple Contexts (User + Theme)</li>
            <li>Custom Hooks (useAuthContext)</li>
            <li>localStorage Persistence</li>
            <li>Dark/Light Theme Toggle</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default HomePage;

