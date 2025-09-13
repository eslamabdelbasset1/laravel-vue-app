<template>
    <div v-if="loading" class="text-center">
        <div class="spinner-border" role="status">
            <span class="visually-hidden">Loading...</span>
        </div>
    </div>

    <div v-else-if="post" class="row justify-content-center">
        <div class="col-md-8">
            <div class="card">
                <img v-if="post.image" :src="'/storage/' + post.image" class="card-img-top" alt="Post image">
                <div class="card-body">
                    <h2 class="card-title">{{ post.title }}</h2>
                    <p class="card-text">{{ post.content }}</p>
                    <p class="text-muted">Posted by {{ post.user.name }} on {{ formatDate(post.created_at) }}</p>
                </div>
            </div>
        </div>
    </div>

    <div v-else class="alert alert-danger">
        Post not found.
    </div>
</template>

<script>
export default {
    name: 'PostDetail',
    data() {
        return {
            post: null,
            loading: true
        }
    },
    async mounted() {
        await this.fetchPost();
    },
    methods: {
        async fetchPost() {
            try {
                const response = await axios.get(`/api/posts/${this.$route.params.id}`);
                this.post = response.data;
            } catch (error) {
                console.error('Error fetching post:', error);
            } finally {
                this.loading = false;
            }
        },
        formatDate(date) {
            return new Date(date).toLocaleDateString();
        }
    }
}
</script>
