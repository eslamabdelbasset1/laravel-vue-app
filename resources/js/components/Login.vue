<template>
    <div class="row justify-content-center">
        <div class="col-md-6">
            <div class="card">
                <div class="card-header">
                    <h3>Login</h3>
                </div>
                <div class="card-body">
                    <form @submit.prevent="login">
                        <div class="mb-3">
                            <label for="email" class="form-label">Email</label>
                            <input type="email" class="form-control" id="email" v-model="form.email" required>
                        </div>
                        <div class="mb-3">
                            <label for="password" class="form-label">Password</label>
                            <input type="password" class="form-control" id="password" v-model="form.password" required>
                        </div>
                        <button type="submit" class="btn btn-primary" :disabled="loading">
                            <span v-if="loading" class="spinner-border spinner-border-sm"></span>
                            Login
                        </button>
                    </form>
                    <p class="mt-3">
                        Don't have an account? <router-link to="/register">Register here</router-link>
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Login',
    data() {
        return {
            form: {
                email: '',
                password: ''
            },
            loading: false
        }
    },
    methods: {
        async login() {
            this.loading = true;
            try {
                const response = await axios.post('/api/login', this.form);
                localStorage.setItem('auth_token', response.data.token);
                this.$store.commit('setUser', response.data.user);
                this.$router.push('/');
            } catch (error) {
                alert(error.response?.data?.message || 'Login failed');
            } finally {
                this.loading = false;
            }
        }
    }
}
</script>
