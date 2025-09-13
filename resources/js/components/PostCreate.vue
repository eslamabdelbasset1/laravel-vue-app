<template>
    <div class="row justify-content-center">
        <div class="col-md-8">
            <div class="card">
                <div class="card-header">
                    <h3>Create Post</h3>
                </div>
                <div class="card-body">
                    <form @submit.prevent="createPost">
                        <div class="mb-3">
                            <label for="title" class="form-label">Title</label>
                            <input type="text" class="form-control" id="title" v-model="form.title" required>
                        </div>
                        <div class="mb-3">
                            <label for="content" class="form-label">Content</label>
                            <textarea class="form-control" id="content" v-model="form.content" rows="5" required></textarea>
                        </div>
                        <div class="mb-3">
                            <label for="image" class="form-label">Image</label>
                            <input type="file" class="form-control" id="image" @change="handleImageUpload" accept="image/*">
                        </div>
                        <button type="submit" class="btn btn-primary" :disabled="loading">
                            <span v-if="loading" class="spinner-border spinner-border-sm"></span>
                            Create Post
                        </button>
                        <router-link to="/" class="btn btn-secondary ms-2">Cancel</router-link>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'PostCreate',
    data() {
        return {
            form: {
                title: '',
                content: '',
                image: null
            },
            loading: false
        }
    },
    methods: {
        handleImageUpload(event) {
            this.form.image = event.target.files[0];
        },
        async createPost() {
            this.loading = true;
            try {
                const formData = new FormData();
                formData.append('title', this.form.title);
                formData.append('content', this.form.content);
                if (this.form.image) {
                    formData.append('image', this.form.image);
                }

                const response = await axios.post('/api/posts', formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
                    }
                });

                this.$router.push('/');
                alert('Post created successfully');
            } catch (error) {
                alert(error.response?.data?.message || 'Error creating post');
            } finally {
                this.loading = false;
            }
        }
    }
}
</script>
