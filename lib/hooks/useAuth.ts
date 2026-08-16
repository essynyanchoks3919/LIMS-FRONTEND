import { useMutation, useQuery } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { AuthResponse, User } from '../types';
import { useRouter } from 'next/navigation';

interface LoginCredentials {
username: string;
password: string;
}

interface RegisterCredentials {
username: string;
fullName: string;
email: string;
role: string;
faculty: string;
password: string;
}

interface RegisterResponse {
id?: number;
username: string;
fullName: string;
email: string;
role: string;
faculty: string;
}

export const useAuth = (onRegisterSuccess?: () => void) => {
const router = useRouter();

/**

LOGIN


The user enters their username and password.
The backend authenticates them and returns a JWT token.
The token is saved in localStorage and the user is

redirected to the dashboard.
*/
const loginMutation = useMutation({
mutationFn: async (credentials: LoginCredentials) => {
const response = await apiClient.post<AuthResponse>(
'/auth/login',
credentials
);

return response;
},

onSuccess: (data) => {
  // Save JWT token after successful login
  apiClient.setAuthToken(data.token);

  // Save logged-in user information
  if (typeof window !== 'undefined') {
    localStorage.setItem('user', JSON.stringify(data.user));
  }

  // Redirect to dashboard only after successful login
  router.push('/dashboard');
},
onError: (error) => {
  console.error("Login failed:", error);
},

});

/**

REGISTER


Registration does NOT automatically authenticate the user.

The user must sign in manually after creating an account.
*/
const registerMutation = useMutation({
mutationFn: async (credentials: RegisterCredentials) => {
const response = await apiClient.post<RegisterResponse>(
'/auth/register',
credentials
);

return response;
},

onSuccess: () => {
  // Notify the page that registration succeeded.
  onRegisterSuccess?.();
},
onError: (error: any) => {
  console.log("Status:", error.response?.status);
  console.log("Data:", error.response?.data);
}
});

/**

GET CURRENT USER


This request is only enabled when a JWT token
already exists in localStorage.
*/
const currentUserQuery = useQuery({
queryKey: ['currentUser'],
queryFn: async () => {
  return await apiClient.get<User>('/auth/me');
},

enabled: !!apiClient.getAuthToken(),

});

/**

LOGOUT


Remove authentication data and return
the user to the login page.
*/
const logout = () => {
apiClient.clearAuthToken();
if (typeof window !== 'undefined') {
  localStorage.removeItem('user');
}

router.push('/login');

};

/**

GET CURRENT USER FROM LOCAL STORAGE
*/
const getCurrentUser = (): User | null => {
if (typeof window !== 'undefined') {
const user = localStorage.getItem('user');

if (user) {
try {
return JSON.parse(user);
} catch (error) {
console.error('Failed to parse stored user:', error);
return null;
}
}
}

return null;

};

return {
loginMutation,
registerMutation,
currentUserQuery,
logout,
getCurrentUser,

// This will be true only when a JWT exists
isAuthenticated: !!apiClient.getAuthToken(),

};
};