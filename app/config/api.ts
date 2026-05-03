import { ENV } from '@/app/utils/constants';

interface FetchOptions extends RequestInit {
  params?: Record<string, string>;
}

export const api = {
  get: async <T>(endpoint: string, options: FetchOptions = {}): Promise<T> => {
    const { params, ...customOptions } = options;
    const queryString = params ? `?${new URLSearchParams(params).toString()}` : '';
    const url = `${ENV.API_BASE_URL}${endpoint}${queryString}`;
    
    const response = await fetch(url, {
      ...customOptions,
      headers: {
        'Content-Type': 'application/json',
        ...customOptions.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  },
};
