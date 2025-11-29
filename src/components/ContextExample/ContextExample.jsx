import { useContext } from 'react';
import { UserContext } from '../../context/UserContext';

// Level 1: Parent Component (no props needed!)
const Level1 = () => {
  return (
    <div style={{ border: '2px solid #51cf66', padding: '20px', margin: '10px' }}>
      <h3>Level 1 Component</h3>
      <p>No props needed! Uses Context directly</p>
      <Level2 />
    </div>
  );
};

// Level 2: Intermediate Component (no props needed!)
const Level2 = () => {
  return (
    <div style={{ border: '2px solid #69db7c', padding: '20px', margin: '10px' }}>
      <h3>Level 2 Component</h3>
      <p>No props needed! Uses Context directly</p>
      <Level3 />
    </div>
  );
};

// Level 3: Another Intermediate Component (no props needed!)
const Level3 = () => {
  return (
    <div style={{ border: '2px solid #8ce99a', padding: '20px', margin: '10px' }}>
      <h3>Level 3 Component</h3>
      <p>No props needed! Uses Context directly</p>
      <Level4 />
    </div>
  );
};

// Level 4: Child Component (gets data directly from Context)
const Level4 = () => {
  const { user } = useContext(UserContext);

  return (
    <div style={{ border: '2px solid #b2f2bb', padding: '20px', margin: '10px' }}>
      <h3>Level 4 Component</h3>
      <p>Gets data directly from Context using useContext hook:</p>
      {user ? (
        <>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </>
      ) : (
        <p style={{ color: '#999' }}>No user data available</p>
      )}
    </div>
  );
};

// Main Context Example Component
const ContextExample = () => {
  return (
    <div style={{ padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px', marginBottom: '30px' }}>
      <h2 style={{ color: '#333', marginBottom: '20px' }}>
        Context API Solution
      </h2>
      <div style={{ backgroundColor: '#fff', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
        <h3 style={{ color: '#51cf66', marginBottom: '10px' }}>How useContext Solves Props Drilling</h3>
        <p style={{ lineHeight: '1.6', color: '#555' }}>
          With <strong>Context API</strong> and <strong>useContext</strong> hook, components can access shared data
          directly without passing props through intermediate components.
        </p>
        <p style={{ lineHeight: '1.6', color: '#555' }}>
          <strong>Benefits:</strong>
        </p>
        <ul style={{ lineHeight: '1.8', color: '#555' }}>
          <li>No need to pass props through intermediate components</li>
          <li>Cleaner component code</li>
          <li>Easier to maintain and refactor</li>
          <li>Components only receive what they need</li>
          <li>Global state management made simple</li>
        </ul>
      </div>
      <div style={{ backgroundColor: '#d1f2eb', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
        <p style={{ margin: 0, color: '#0c5460' }}>
          <strong>Notice:</strong> Level 2 and Level 3 components don't need to receive or pass any props!
          They can access Context data directly if needed, or simply ignore it.
        </p>
      </div>
      <Level1 />
    </div>
  );
};

export default ContextExample;

