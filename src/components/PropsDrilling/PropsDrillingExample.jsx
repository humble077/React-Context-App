// PROPS DRILLING EXAMPLE
// This demonstrates the problem of props drilling where props are passed
// through multiple components even when they're not needed by intermediate components

// Level 1: Parent Component
const Level1 = ({ userData }) => {
  return (
    <div style={{ border: '2px solid #ff6b6b', padding: '20px', margin: '10px' }}>
      <h3>Level 1 Component</h3>
      <p>Receives userData prop but doesn't use it directly</p>
      <Level2 userData={userData} />
    </div>
  );
};

// Level 2: Intermediate Component (doesn't need userData)
const Level2 = ({ userData }) => {
  return (
    <div style={{ border: '2px solid #4ecdc4', padding: '20px', margin: '10px' }}>
      <h3>Level 2 Component</h3>
      <p>Doesn't use userData but must pass it down</p>
      <Level3 userData={userData} />
    </div>
  );
};

// Level 3: Another Intermediate Component (doesn't need userData)
const Level3 = ({ userData }) => {
  return (
    <div style={{ border: '2px solid #95e1d3', padding: '20px', margin: '10px' }}>
      <h3>Level 3 Component</h3>
      <p>Doesn't use userData but must pass it down</p>
      <Level4 userData={userData} />
    </div>
  );
};

// Level 4: Child Component (actually needs userData)
const Level4 = ({ userData }) => {
  return (
    <div style={{ border: '2px solid #f38181', padding: '20px', margin: '10px' }}>
      <h3>Level 4 Component</h3>
      <p>Finally uses the userData:</p>
      <p><strong>Name:</strong> {userData.name}</p>
      <p><strong>Email:</strong> {userData.email}</p>
    </div>
  );
};

// Main Props Drilling Example Component
const PropsDrillingExample = () => {
  const userData = {
    name: 'John Doe',
    email: 'john@example.com',
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px', marginBottom: '30px' }}>
      <h2 style={{ color: '#333', marginBottom: '20px' }}>
        Props Drilling Example
      </h2>
      <div style={{ backgroundColor: '#fff', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
        <h3 style={{ color: '#ff6b6b', marginBottom: '10px' }}>What is Props Drilling?</h3>
        <p style={{ lineHeight: '1.6', color: '#555' }}>
          <strong>Props drilling</strong> occurs when you pass data (props) through multiple levels of components
          even though intermediate components don't actually need that data. They just pass it down to child components.
        </p>
        <p style={{ lineHeight: '1.6', color: '#555' }}>
          <strong>Problems:</strong>
        </p>
        <ul style={{ lineHeight: '1.8', color: '#555' }}>
          <li>Makes code harder to maintain</li>
          <li>Creates unnecessary coupling between components</li>
          <li>Makes refactoring difficult</li>
          <li>Clutters component props with unused data</li>
        </ul>
      </div>
      <div style={{ backgroundColor: '#fff3cd', padding: '15px', borderRadius: '5px', marginBottom: '15px' }}>
        <p style={{ margin: 0, color: '#856404' }}>
          <strong>Notice:</strong> Level 2 and Level 3 components don't use userData but must receive and pass it down!
        </p>
      </div>
      <Level1 userData={userData} />
    </div>
  );
};

export default PropsDrillingExample;

