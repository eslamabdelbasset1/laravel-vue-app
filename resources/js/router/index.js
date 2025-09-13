import { createRouter, createWebHistory } from 'vue-router';
import About from '../components/About.vue';
import Home from '../components/PostList.vue';
import PostDetail from '../components/PostDetail.vue';
import PostCreate from '../components/PostCreate.vue';
import Login from '../components/Login.vue';
import Register from '../components/Register.vue';

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home
    },
    {
        path: '/about',
        name: 'About',
        component: About
    },
    {
        path: '/posts/:id',
        name: 'PostDetail',
        component: PostDetail
    },
    {
        path: '/posts/create',
        name: 'PostCreate',
        component: PostCreate,
        meta: { requiresAuth: true }
    },
    {
        path: '/login',
        name: 'Login',
        component: Login
    },
    {
        path: '/register',
        name: 'Register',
        component: Register
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

// Navigation guard for authentication
router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('auth_token');
    const requiresAuth = to.matched.some(record => record.meta.requiresAuth);

    if (requiresAuth && !token) {
        next('/login');
    } else {
        next();
    }
});

export default router;
