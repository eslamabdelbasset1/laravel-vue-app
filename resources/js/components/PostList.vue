<template>
    <div>
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h2>Posts</h2>
            <router-link v-if="$store.state.user" to="/posts/create" class="btn btn-primary">
                Create Post
            </router-link>
        </div>

        <div v-if="loading" class="text-center">
            <div class="spinner-border" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
        </div>

        <div v-else-if="posts.length === 0" class="alert alert-info">
            No posts found.
        </div>

        <div v-else class="row">
            <div v-for="post in posts" :key="post.id" class="col-md-6 mb-4">
                <div class="card h-100">
                    <img v-if="post.image" :src="'/storage/' + post.image" class="card-img-top" alt="Post image" style="height: 200px; object-fit: cover;">
                    <div class="card-body">
                        <h5 class="card-title">{{ post.title }}</h5>
                        <p class="card-text">{{ post.content.substring(0, 100) }}...</p>
                        <p class="text-muted">By {{ post.user.name }}</p>
                    </div>
                    <div class="card-footer">
                        <router-link :to="'/posts/' + post.id" class="btn btn-primary btn-sm">
                            Read More
                        </router-link>
                        <button v-if="$store.state.user && $store.state.user.id === post.user_id"
                                @click="deletePost(post.id)"
                                class="btn btn-danger btn-sm ms-2">
                            Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'PostList',
    data() {
        return {
            posts: [],
            loading: true
        }
    },
    async mounted() {
        await this.fetchPosts();
    },
    methods: {
        async fetchPosts() {
            try {
                const response = await axios.get('/api/posts');
                this.posts = response.data;
            } catch (error) {
                console.error('Error fetching posts:', error);
            } finally {
                this.loading = false;
            }
        },
        async deletePost(id) {
            if (!confirm('Are you sure you want to delete this post?')) return;

            try {
                await axios.delete(`/api/posts/${id}`, {
                    headers: {
                        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
                    }
                });
                this.posts = this.posts.filter(post => post.id !== id);
                alert('Post deleted successfully');
            } catch (error) {
                alert('Error deleting post');
            }
        }
    }
}
</script>
