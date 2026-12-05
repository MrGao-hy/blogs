import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import i18n from '@/i18n'

const routes: RouteRecordRaw[] = [
    {
        path: '/screen',
        name: 'screen',
        component: () => import('@/views/screen/Index.vue'),
        meta: { titleKey: 'screen.title' },
    },
    {
        path: '/',
        component: () => import('@/layouts/DefaultLayout.vue'),
        children: [
            {
                path: '',
                name: 'home',
                component: () => import('@/views/home/Index.vue'),
                meta: { titleKey: 'nav.home' },
            },
            {
                path: '/works',
                name: 'works',
                component: () => import('@/views/works/Index.vue'),
                meta: { titleKey: 'nav.works' },
            },
            {
                path: '/timeline',
                name: 'timeline',
                component: () => import('@/views/timeline/Index.vue'),
                meta: { titleKey: 'nav.timeline' },
            },
            {
                path: '/stack',
                name: 'stack',
                component: () => import('@/views/stack/Index.vue'),
                meta: { titleKey: 'nav.stack' },
            },
            {
                path: '/about',
                name: 'about',
                component: () => import('@/views/about/Index.vue'),
                meta: { titleKey: 'nav.about' },
            },
            {
                path: '/:pathMatch(.*)*',
                name: 'not-found',
                component: () => import('@/views/NotFound.vue'),
                meta: { titleKey: 'notFound.title' },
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
    const titleKey = to.meta.titleKey as string | undefined
    if (titleKey) {
        // afterEach 不在 setup 上下文内，使用全局 i18n 实例而非 useI18n()
        document.title = `${i18n.global.t(titleKey)} | ${base}`
    } else {
        document.title = base
    }
})

export default router
