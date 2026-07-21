<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()
const open = ref(false)
const isZh = ref(locale.value === 'zh-CN')

const links = [
    { to: '/', label: 'nav.home', exact: true },
    { to: '/works', label: 'nav.works', exact: false },
    { to: '/timeline', label: 'nav.timeline', exact: false },
    { to: '/stack', label: 'nav.stack', exact: false },
    { to: '/about', label: 'nav.about', exact: false },
]

function toggleLang() {
    isZh.value = !isZh.value
    locale.value = isZh.value ? 'zh-CN' : 'en-US'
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
                <button
                    class="lang-switch"
                    :class="{ zh: isZh }"
                    @click="toggleLang"
                    :title="isZh ? 'Switch to English' : '切换中文'"
                >
                    <svg
                        class="lang-globe"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M2 12h20" />
                        <path
                            d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z"
                        />
                    </svg>
                    <span class="lang-slider">
                        <span class="lang-option en">EN</span>
                        <span class="lang-option zh">中</span>
                    </span>
                </button>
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
    max-width: 98vw;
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
.lang-switch {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 4px;
    border: 1px solid var(--border);
    border-radius: 20px;
    background: rgba(255, 255, 255, 0.03);
    cursor: pointer;
    transition:
        border-color 0.3s,
        background 0.3s;
    outline: none;
}
.lang-switch:hover {
    border-color: rgba(0, 229, 255, 0.3);
    background: rgba(0, 229, 255, 0.04);
}
.lang-globe {
    width: 16px;
    height: 16px;
    color: var(--accent);
    opacity: 0.8;
    transition:
        opacity 0.2s,
        transform 0.4s;
    flex-shrink: 0;
}
.lang-switch:hover .lang-globe {
    opacity: 1;
    transform: rotate(15deg);
}
.lang-switch:active .lang-globe {
    transform: rotate(-15deg) scale(0.9);
}
.lang-slider {
    position: relative;
    display: flex;
    align-items: center;
    background: rgba(255, 255, 255, 0.04);
    border-radius: 14px;
    padding: 2px;
    overflow: hidden;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.5px;
}
.lang-option {
    position: relative;
    z-index: 1;
    padding: 3px 10px;
    transition: color 0.25s;
    user-select: none;
}
.lang-switch:not(.zh) .lang-option.en,
.lang-switch.zh .lang-option.zh {
    color: var(--text-h);
}
.lang-switch.zh .lang-option.en,
.lang-switch:not(.zh) .lang-option.zh {
    color: var(--text-mute);
}
.lang-slider::before {
    content: '';
    position: absolute;
    top: 2px;
    left: 2px;
    width: calc(50% - 2px);
    height: calc(100% - 4px);
    border-radius: 12px;
    background: linear-gradient(135deg, rgba(0, 229, 255, 0.18), rgba(24, 224, 197, 0.12));
    border: 1px solid rgba(0, 229, 255, 0.15);
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: 0;
}
.lang-switch.zh .lang-slider::before {
    transform: translateX(calc(100% + 2px));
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
