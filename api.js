// API Layer for Express backend (works with both local and production)

// Determine API URL based on environment
const API_URL = window.location.hostname === 'localhost'
    ? 'http://localhost:10000/api'
    : '/api'; // Production: same domain


let authToken = localStorage.getItem('authToken');

const API = {
    // Authentication methods
    async register(email, password, name, studentClass) {
        try {
            const response = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email,
                    password,
                    name,
                    studentClass
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Regisztrációs hiba');
            }

            return { success: true, data: data.user };
        } catch (error) {
            console.error('Registration error:', error);
            return { success: false, error: error.message };
        }
    },

    async login(email, password) {
        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Bejelentkezési hiba');
            }

            // Save token
            authToken = data.token;
            localStorage.setItem('authToken', authToken);

            return { success: true, data: data };
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, error: error.message };
        }
    },

    async logout() {
        authToken = null;
        localStorage.removeItem('authToken');
        return { success: true };
    },

    async getCurrentUser() {
        try {
            if (!authToken) {
                return null;
            }

            const response = await fetch(`${API_URL}/auth/me`, {
                headers: {
                    'Authorization': `Bearer ${authToken}`
                }
            });

            if (!response.ok) {
                // Token invalid, clear it
                authToken = null;
                localStorage.removeItem('authToken');
                return null;
            }

            const data = await response.json();
            return data.user;
        } catch (error) {
            console.error('Get user error:', error);
            return null;
        }
    },

    async getSession() {
        const user = await this.getCurrentUser();
        return user ? { user } : null;
    },

    // Item methods
    async addItem(itemData) {
        try {
            if (!authToken) {
                throw new Error('Nincs bejelentkezve');
            }

            const response = await fetch(`${API_URL}/items`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${authToken}`
                },
                body: JSON.stringify(itemData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Hiba a tárgy hozzáadásakor');
            }

            return { success: true, data: data.data };
        } catch (error) {
            console.error('Add item error:', error);
            return { success: false, error: error.message };
        }
    },

    async getItems() {
        try {
            const response = await fetch(`${API_URL}/items`);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Hiba a tárgyak lekérdezésekor');
            }

            return { success: true, data: data.data || [] };
        } catch (error) {
            console.error('Get items error:', error);
            return { success: false, error: error.message, data: [] };
        }
    },

    async deleteItem(itemId) {
        try {
            if (!authToken) {
                throw new Error('Nincs bejelentkezve');
            }

            const response = await fetch(`${API_URL}/items/${itemId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${authToken}`
                }
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Hiba a törléskor');
            }

            return { success: true };
        } catch (error) {
            console.error('Delete item error:', error);
            return { success: false, error: error.message };
        }
    },

    // Real-time subscription (polling)
    subscribeToItems(callback) {
        // Simple polling every 5 seconds
        const interval = setInterval(async () => {
            const result = await this.getItems();
            if (result.success) {
                callback({ eventType: 'REFRESH', data: result.data });
            }
        }, 5000);

        return {
            unsubscribe: () => clearInterval(interval)
        };
    }
};
