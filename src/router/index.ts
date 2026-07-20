import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
    {
        path: '/screen',
        name: 'screen',
        component: () => import('@/views/screen/Index.vue'),
        meta: { title: '数据大屏' },
    },
    {
        path: '/',
        component: () => import('@/layouts/DefaultLayout.vue'),
        children: [
            {
                path: '',
                name: 'home',
                component: () => import('@/views/home/Index.vue'),
                meta: { title: '首页' },
            },
            {
                path: '/works',
                name: 'works',
                component: () => import('@/views/works/Index.vue'),
                meta: { title: '作品' },
            },
            {
                path: '/timeline',
                name: 'timeline',
                component: () => import('@/views/timeline/Index.vue'),
                meta: { title: '时间线' },
            },
            {
                path: '/stack',
                name: 'stack',
                component: () => import('@/views/stack/Index.vue'),
                meta: { title: '技术栈' },
            },
            {
                path: '/about',
                name: 'about',
                component: () => import('@/views/about/Index.vue'),
                meta: { title: '关于' },
            },
            {
                path: '/:pathMatch(.*)*',
                name: 'not-found',
                component: () => import('@/views/NotFound.vue'),
                meta: { title: '页面走丢了' },
            },
        ],
    },
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) return savedPosition
        if (to.hash) return { el: to.hash, behavior: 'smooth' }
        if (from.path !== to.path) return { top: 0, behavior: 'smooth' }
        return {}
    },
})

router.afterEach(to => {
    const base = 'HY · Blog'
    document.title = to.meta.title ? `${to.meta.title} | ${base}` : base
})

export default router
