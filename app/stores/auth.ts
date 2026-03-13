import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null as any,
        token: null as string | null,
        isInitialized: false,
    }),
    
    actions: {
        async init() {
            if (this.isInitialized) return;
            
            const savedToken = localStorage.getItem('monopoly_auth_token');
            if (savedToken) {
                this.token = savedToken;
                try {
                    const res = await $fetch<any>('/api/auth/me', {
                        headers: { Authorization: `Bearer ${savedToken}` }
                    });
                    this.user = res.user;
                } catch (e) {
                    this.logout();
                }
            }
            this.isInitialized = true;
        },
        
        async login(email: string, password: string) {
            try {
                const res = await $fetch<any>('/api/auth/login', {
                    method: 'POST',
                    body: { email, password }
                });
                this.user = res.user;
                this.token = res.token;
                localStorage.setItem('monopoly_auth_token', res.token);
                return { success: true };
            } catch (e: any) {
                return { success: false, message: e.statusMessage || 'Erreur de connexion' };
            }
        },
        
        async register(email: string, password: string, name: string) {
            try {
                const res = await $fetch<any>('/api/auth/register', {
                    method: 'POST',
                    body: { email, password, name }
                });
                this.user = res.user;
                this.token = res.token;
                localStorage.setItem('monopoly_auth_token', res.token);
                return { success: true };
            } catch (e: any) {
                return { success: false, message: e.statusMessage || "Erreur lors de l'inscription" };
            }
        },
        
        async updateCurrentRoom(roomId: string | null) {
            if (!this.token) return;
            try {
                await $fetch('/api/auth/update-room', {
                    method: 'POST',
                    headers: { Authorization: `Bearer ${this.token}` },
                    body: { roomId }
                });
                if (this.user) this.user.currentRoomId = roomId;
            } catch (e) {
                console.error("Failed to update user room:", e);
            }
        },
        
        logout() {
            this.user = null;
            this.token = null;
            localStorage.removeItem('monopoly_auth_token');
        }
    }
});
