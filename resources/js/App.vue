<template>
    <div id="app">
        <nav class="navbar navbar-expand-lg navbar-light bg-light mb-4">
            <div class="container">
                <router-link to="/" class="navbar-brand">Laravel + Vue 3 Blog</router-link>

                <div class="navbar-nav ms-auto">
                    <router-link to="/" class="nav-link">Home</router-link>

                    <template v-if="$store.state.user">
                        <router-link to="/posts/create" class="nav-link">Create Post</router-link>
                        <span class="nav-link">Welcome, {{ $store.state.user.name }}</span>
                        <button @click="logout" class="btn btn-outline-danger btn-sm ms-2">Logout</button>
                    </template>

                    <template v-else>
                        <router-link to="/login" class="nav-link">Login</router-link>
                        <router-link to="/register" class="nav-link">Register</router-link>
                    </template>
                </div>
            </div>
        </nav>

        <div class="container">
            <router-view></router-view>
        </div>
    </div>
</template>

<script>
export default {
    name: 'App',
    async mounted() {
        if (this.$store.state.token) {
            await this.$store.dispatch('fetchUser');
        }
    },
    methods: {
        async logout() {
            try {
                await axios.post('/api/logout', {}, {
                    headers: {
                        'Authorization': `Bearer ${this.$store.state.token}`
                    }
                });
            } catch (error) {
                console.error('Logout error:', error);
            } finally {
                this.$store.commit('logout');
                this.$router.push('/login');
            }
        }
    }
}
</script>
