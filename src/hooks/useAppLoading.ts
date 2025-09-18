import { useState, useEffect } from 'react';

export function useAppLoading() {
  const [isLoading, setIsLoading] = useState(true);
  const [minLoadingTime, setMinLoadingTime] = useState(true);

  // In production, we don't need to check API endpoints since we're using local storage
  // Just show loading for minimum time for better UX
  useEffect(() => {
    const timer = setTimeout(() => {
      setMinLoadingTime(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Determine if loading should continue
  useEffect(() => {
    // In production, only depend on minimum loading time
    // In development, we can add API checks if needed
    const shouldShowLoading = minLoadingTime;
    
    setIsLoading(shouldShowLoading);
  }, [minLoadingTime]);

  return {
    isLoading,
    jobsLoaded: true, // Always true in production since we use local storage
    candidatesLoaded: true, // Always true in production since we use local storage
  };
}
