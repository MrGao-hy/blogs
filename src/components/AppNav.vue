<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()
const open = ref(false)

const links = [
    { to: '/', label: 'nav.home', exact: true },
    { to: '/works', label: 'nav.works', exact: false },
    { to: '/timeline', label: 'nav.timeline', exact: false },
    { to: '/stack', label: 'nav.stack', exact: false },
    { to: '/about', label: 'nav.about', exact: false },
]

function toggleLang() {
    locale.value = locale.value === 'zh-CN' ? 'en-US' : 'zh-CN'
    localStorage.setItem('lang', locale.value)
}
</script>

<template>
    <header class="nav">
        <div class="nav-inner">
            <router-link to="/" class="logo">
                <span class="logo-mark">HY</span>
                <span class="logo-text">.dev</span>
            </router-link>

            <button class="burger" :class="{ on: open }" @click="open = !open" aria-label="menu">
                <span></span><span></span><span></span>
            </button>

            <nav class="links" :class="{ on: open }">
                <router-link v-for="l in links" :key="l.to" :to="l.to" class="link" @click="open = false">
                    {{ t(l.label) }}
                </router-link>
                <button class="link lang-btn" @click="toggleLang">{{ t('common.switchLang') }}</button>
            </nav>
        </div>
    </header>
</template>

<style scoped lang="scss">
.nav {
    position: sticky;
    top: 0;
    z-index: 50;
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    background: rgba(7, 11, 22, 0.55);
    border-bottom: 1px solid var(--border);
}
.nav-inner {
    max-width: 1180px;
    margin: 0 auto;
    padding: 14px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.logo {
    display: flex;
    align-items: baseline;
    gap: 2px;
    font-family: var(--heading);
    font-weight: 900;
    font-size: 20px;
}
.logo-mark {
    background: var(--grad);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
}
.logo-text {
    color: var(--text-mute);
    font-size: 14px;
}
.links {
    display: flex;
    gap: 8px;
}
.link {
    position: relative;
    padding: 8px 14px;
    color: var(--text);
    border-radius: 10px;
    font-size: 14px;
    transition:
        color 0.2s,
        background 0.2s;
    cursor: pointer;
}
.lang-btn {
    background: none;
    border: 1px solid var(--border);
    color: var(--accent);
    font-weight: 600;
}
.lang-btn:hover {
    border-color: var(--accent);
    background: rgba(0, 229, 255, 0.06);
}
.link::after {
    content: '';
    position: absolute;
    left: 14px;
    right: 14px;
    bottom: 4px;
    height: 2px;
    background: var(--grad);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s;
}
.link:hover {
    color: var(--text-h);
}
.link:hover::after,
.link.router-link-exact-active::after {
    transform: scaleX(1);
}
.link.router-link-exact-active {
    color: var(--text-h);
}
.burger {
    display: none;
    flex-direction: column;
    gap: 5px;
    background: none;
    border: 0;
    cursor: pointer;
    padding: 6px;
}
.burger span {
    width: 24px;
    height: 2px;
    background: var(--text-h);
    border-radius: 2px;
    transition:
        transform 0.3s,
        opacity 0.3s;
}
.burger.on span:nth-child(1) {
    transform: translateY(7px) rotate(45deg);
}
.burger.on span:nth-child(2) {
    opacity: 0;
}
.burger.on span:nth-child(3) {
    transform: translateY(-7px) rotate(-45deg);
}

@media (max-width: 720px) {
    .burger {
        display: flex;
    }
    .links {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        flex-direction: column;
        background: rgba(7, 11, 22, 0.95);
        border-bottom: 1px solid var(--border);
        padding: 12px;
        gap: 4px;
        transform: translateY(-10px);
        opacity: 0;
        pointer-events: none;
        transition:
            opacity 0.25s,
            transform 0.25s;
    }
    .links.on {
        opacity: 1;
        transform: translateY(0);
        pointer-events: auto;
    }
}
</style>
