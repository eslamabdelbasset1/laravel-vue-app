<template>
    <div class="row justify-content-center">
        <div class="col-md-6">
            <div class="card">
                <div class="card-header">
                    <h3>Register</h3>
                </div>
                <div class="card-body">
                    <form @submit.prevent="register">
                        <div class="mb-3">
                            <label for="name" class="form-label">Name</label>
                            <input type="text" class="form-control" id="name" v-model="form.name" required>
                        </div>
                        <div class="mb-3">
                            <label for="email" class="form-label">Email</label>
                            <input type="email" class="form-control" id="email" v-model="form.email" required>
                        </div>
                        <div class="mb-3">
                            <label for="password" class="form-label">Password</label>
                            <input type="password" class="form-control" id="password" v-model="form.password" required>
                        </div>
                        <div class="mb-3">
                            <label for="password_confirmation" class="form-label">Confirm Password</label>
                            <input type="password" class="form-control" id="password_confirmation" v-model="form.password_confirmation" required>
                        </div>
                        <button type="submit" class="btn btn-primary" :disabled="loading">
                            <span v-if="loading" class="spinner-border spinner-border-sm"></span>
                            Register
                        </button>
                    </form>
                    <p class="mt-3">
                        Already have an account? <router-link to="/login">Login here</router-link>
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Register',
    data() {
        return {
            form: {
                name: '',
                email: '',
                password: '',
                password_confirmation: ''
            },
            loading: false
        }
    },
    methods: {
        async register() {
            this.loading = true;
            try {
                const response = await axios.post('/api/register', this.form);
                localStorage.setItem('auth_token', response.data.token);
                this.$store.commit('setUser', response.data.user);
                this.$router.push('/');
            } catch (error) {
                alert(error.response?.data?.message || 'Registration failed');
            } finally {
                this.loading = false;
            }
        }
    }
}
</script>
