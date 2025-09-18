// API Health Check Utility
export async function checkApiHealth(): Promise<boolean> {
  try {
    const response = await fetch('/api/health', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (response.ok) {
      console.log('✅ API is healthy');
      return true;
    } else {
      console.warn('⚠️ API returned non-200 status:', response.status);
      return false;
    }
  } catch (error) {
    console.error('❌ API health check failed:', error);
    return false;
  }
}

// Check if MSW is running
export function checkMSWStatus(): boolean {
  if (typeof window !== 'undefined') {
    // Check if MSW is available
    const mswAvailable = !!(window as any).msw;
    console.log('MSW Available:', mswAvailable);
    return mswAvailable;
  }
  return false;
}

// Debug API endpoints
export async function debugApiEndpoints(): Promise<void> {
  console.log('🔍 Debugging API endpoints...');
  
  const endpoints = [
    '/api/jobs',
    '/api/candidates',
    '/api/assessments',
    '/api/health'
  ];
  
  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      
      console.log(`${endpoint}: ${response.status} ${response.statusText}`);
    } catch (error) {
      console.error(`${endpoint}: Error -`, error);
    }
  }
}
