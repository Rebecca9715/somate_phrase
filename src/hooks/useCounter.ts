import { useEffect, useState } from 'react';

// Mock global counter storage to simulate backend
let mockGlobalCounter = 0;

// Custom hook for global visitor counter functionality
export function useCounter() {
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Mock API call to fetch and update global counter
    const fetchAndUpdateCount = async () => {
      try {
        setLoading(true);
        
        // Simulate API request delay
        await new Promise(resolve => setTimeout(resolve, 600));
        
        // Initialize with random starting value if first load
        if (mockGlobalCounter === 0) {
          mockGlobalCounter = Math.floor(Math.random() * 1000) + 1;
        }
        
        // Set current count
        setCount(mockGlobalCounter);
        
        // Simulate increment on server
        await new Promise(resolve => setTimeout(resolve, 300));
        mockGlobalCounter++;
      } catch (error) {
        console.error('Failed to fetch counter:', error);
        setCount(1); // Fallback value
      } finally {
        setLoading(false);
      }
    };

    fetchAndUpdateCount();
  }, []);

  // Return 0 while loading to prevent layout shift
  return loading ? 0 : count;
}