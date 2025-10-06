
import { auth } from "../auth"

export class ApiClient {
  private static readonly DEFAULT_API_URL = 'https://v2.misturadevelopment.org/api/';
  //private static readonly DEFAULT_API_URL = 'http://candmv2.test/api/';
  private readonly baseUrl: string;

  constructor() {
    console.log(`Initializing API client  in ${process.env.NODE_ENV} mode`);
    this.baseUrl = (process.env.NODE_ENV === "development" && process.env.DEFAULT_API_URL)
      ? (process.env.DEFAULT_API_URL || ApiClient.DEFAULT_API_URL)
      : (process.env.API_BASE_URL ?? ApiClient.DEFAULT_API_URL);
      
      console.log(`Using API base URL: ${this.baseUrl}`);
    /* this.baseUrl = ApiClient.validateAndNormalizeUrl(
      baseUrl ?? process.env.API_BASE_URL ?? ApiClient.DEFAULT_API_URL
    ); */
  }

  private static validateAndNormalizeUrl(url: string): string {
    if (!url) {
      console.warn('Using default API URL due to empty configuration');
      return ApiClient.DEFAULT_API_URL;
    }

    try {
      const parsed = new URL(url);
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        console.warn(`Invalid protocol in API URL: ${url}. Using default.`);
        return ApiClient.DEFAULT_API_URL;
      }
      return url.endsWith('/') ? url : `${url}/`;
    } catch (e) {
      console.error(`Invalid API URL configuration: ${url}`, e);
      return ApiClient.DEFAULT_API_URL;
    }
  }

  private async getAuthHeaders(token?: string, isFormData: boolean = false): Promise<Record<string, string>> {
    const headers: Record<string, string> = {};
    
    // Don't set Content-Type for FormData - browser will set it with boundary
    if (!isFormData) {
      headers['Content-Type'] = 'application/json';
    }

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
      return headers;
    }
    
    try {
      // Only try to get session server-side
      if (typeof window === 'undefined') {
        const session = await auth();
        if (session?.user?.id) {
          headers['Authorization'] = `Bearer ${session.user.id}`;
        }
      }
    } catch (e) {
      console.error('Failed to get auth session', e);
    }

    if (!headers['Authorization']) {
      console.warn("No session token available - using unauthenticated request");
    }
    
    return headers;
  }

  private async handleResponse(response: Response) {
    console.log("🚀 ~ ApiClient ~ handleResponse ~ response:", response)
    if (!response.ok) {
      let errorMessage = `API Error: ${response.status} ${response.statusText}`;
      try {
        const errorData = await response.json();
        errorMessage += ` - ${errorData.message || JSON.stringify(errorData)}`;
      } catch (e) {
        console.error('Failed to parse error response', e);
      }
      throw new Error(errorMessage);
    }
    return response.json();
  }

  async get(endpoint: string) {
    const headers = await this.getAuthHeaders();
    console.log(`Making GET request to ${this.baseUrl}${endpoint}`);
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'GET',
      headers,
    });
    return this.handleResponse(response);
  }

  async post(endpoint: string, data: unknown, ) {
    //const headers = await this.getAuthHeaders(token);
    const isFormData = data instanceof FormData;
    const headers = await this.getAuthHeaders(undefined, isFormData);
    console.log(`Making POST request to ${this.baseUrl}${endpoint}`);
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers,
      body: isFormData ? data : JSON.stringify(data),
    });
    
    return this.handleResponse(response);
  }

  async put(endpoint: string, data: unknown) {
    const isFormData = data instanceof FormData;
    const headers = await this.getAuthHeaders(undefined, isFormData);
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'PUT',
      headers,
      body: isFormData ? data : JSON.stringify(data),
    });
    return this.handleResponse(response);
  }

  async delete(endpoint: string) {
    const headers = await this.getAuthHeaders();
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'DELETE',
      headers,
    });
    return this.handleResponse(response);
  }
}

export const apiClient = new ApiClient();
