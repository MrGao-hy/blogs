<script setup lang="ts">
const year = new Date().getFullYear()
const socials = [
    { label: 'GitHub', href: 'https://github.com', icon: '⌥' },
    { label: 'Email', href: 'mailto:hi@example.com', icon: '✉' },
    { label: 'Blog', href: '/', icon: '✦' },
]
</script>

<template>
    <footer class="footer">
        <div class="f-inner">
            <div class="f-brand">
                <span class="gradient-text">HY.dev</span>
                <p>构建有温度的代码 · 探索 AI 与全栈的边界</p>
            </div>
            <div class="f-social">
                <a v-for="s in socials" :key="s.label" :href="s.href" target="_blank" rel="noopener">
                    <span class="ic">{{ s.icon }}</span>{{ s.label }}
                </a>
            </div>
        </div>
        <div class="f-copy">© {{ year }} HY · Crafted with Vue 3 & TypeScript</div>
    </footer>
</template>

<style scoped lang="scss">
.footer {
    position: relative;
    z-index: 2;
    border-top: 1px solid var(--border);
    background: rgba(7, 11, 22, 0.6);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
}
.f-inner {
    max-width: 1180px;
    margin: 0 auto;
    padding: 48px 24px 24px;
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 24px;
}
.f-brand span {
    font-family: var(--heading);
    font-size: 22px;
    font-weight: 900;
}
.f-brand p {
    margin: 8px 0 0;
    color: var(--text-mute);
    font-size: 13px;
}
.f-social {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
}
.f-social a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    border: 1px solid var(--border);
    border-radius: 999px;
    color: var(--text);
    font-size: 13px;
    transition: all 0.25s;
}
.f-social a:hover {
    border-color: var(--border-glow);
    color: var(--text-h);
    box-shadow: var(--shadow-glow);
}
.ic {
    color: var(--accent);
}
.f-copy {
    text-align: center;
    padding: 18px;
    color: var(--text-mute);
    font-size: 12px;
    border-top: 1px solid var(--border);
}
</style>
