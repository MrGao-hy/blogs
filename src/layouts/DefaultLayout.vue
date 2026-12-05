<script setup lang="ts">
import { useRoute } from 'vue-router'
import ParticleBg from '@/components/ParticleBg.vue'
import AppNav from '@/components/AppNav.vue'
import AppFooter from '@/components/AppFooter.vue'
import CommandPalette from '@/components/CommandPalette.vue'
import TerminalOverlay from '@/components/TerminalOverlay.vue'

const route = useRoute()
</script>

<template>
    <ParticleBg />
    <AppNav />
    <main class="main">
        <router-view v-slot="{ Component }">
            <transition name="page" mode="out-in">
                <div :key="route.path">
                    <component :is="Component" />
                </div>
            </transition>
        </router-view>
    </main>
    <AppFooter />
    <CommandPalette />
    <TerminalOverlay />
</template>

<style scoped lang="scss">
.main {
    position: relative;
    z-index: 1;
    min-height: calc(100vh - 120px);
}
.page-enter-active,
.page-leave-active {
    transition: opacity 0.3s ease, transform 0.3s ease;
}
.page-enter-from {
    opacity: 0;
    transform: translateY(16px);
}
.page-leave-to {
    opacity: 0;
    transform: translateY(-16px);
}
</style>
