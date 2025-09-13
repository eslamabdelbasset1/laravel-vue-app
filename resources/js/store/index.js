import { createStore } from 'vuex';

const store = createStore({
    state: {
        user: null,
        token: localStorage.getItem('auth_token') || null
    },
    mutations: {
        setUser(state, user) {
            state.user = user;
        },
        setToken(state, token) {
            state.token = token;
            localStorage.setItem('auth_token', token);
        },
        logout(state) {
            state.user = null;
            state.token = null;
            localStorage.removeItem('auth_token');
        }
    },
    actions: {
        async fetchUser({ commit, state }) {
            try {
                const response = await axios.get('/api/user', {
                    headers: {
                        'Authorization': `Bearer ${state.token}`
                    }
                });
                commit('setUser', response.data);
            } catch (error) {
                console.error('Error fetching user:', error);
                commit('logout');
            }
        }
    },
    getters: {
        isAuthenticated: state => !!state.token,
        currentUser: state => state.user
    }
});

export default store;
