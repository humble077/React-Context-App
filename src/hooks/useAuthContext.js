import { useContext } from 'react';
import { UserContext } from '../context/UserContext';

// Custom hook to use UserContext
export const useAuthContext = () => {
  const context = useContext(UserContext);
  
  if (!context) {
    throw new Error('useAuthContext must be used within a UserProvider');
  }
  
  return context;
};

