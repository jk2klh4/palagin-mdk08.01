import {createRouter, createWebHistory} from 'vue-router'

import AppMain from '@/components/Main.vue'
import AppContent from '@/components/Content.vue'
import AppAbout from '@/components/About.vue'
import AppE404 from '@/components/E404.vue'

const routes = [
    {
        path: '/',
        component: AppMain
    },
    {
        path: '/product',
        component: AppContent
    },
    {
        path: '/about',
        component: AppAbout
    },
    {
        path: '/:any(.*)',
        component: AppE404
    }
];

export default createRouter(
    {
        routes,
        history: createWebHistory()
    }
);