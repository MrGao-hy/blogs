<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { socials } from '@/data/site'
import IconMap from '@/data/icon'

const { t } = useI18n()
const year = new Date().getFullYear()

function isMail(href: string) {
    return href.includes('mailto:')
}
</script>

<template>
    <footer class="footer">
        <div class="f-inner">
            <div class="f-left">
                <span class="gradient-text f-name">HY.dev</span>
                <span class="f-sep">·</span>
                <span class="f-copy">{{ t('footer.copy', { year }) }}</span>
            </div>
            <div class="f-right">
                <a
                    v-for="s in socials"
                    :key="s.label"
                    :href="s.href"
                    :target="isMail(s.href) ? undefined : '_blank'"
                    :rel="isMail(s.href) ? undefined : 'noopener'"
                    class="f-link"
                >
                    <component :is="IconMap[s.icon]"></component>
                    <span>{{ s.label }}</span>
                </a>
            </div>
        </div>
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
    padding: 20px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
}
.f-left {
    display: flex;
    align-items: center;
    gap: 8px;
}
.f-name {
    font-family: var(--heading);
    font-size: 16px;
    font-weight: 900;
}
.f-sep {
    color: var(--text-mute);
    font-size: 12px;
}
.f-copy {
    color: var(--text-mute);
    font-size: 12px;
}
.f-right {
    display: flex;
    align-items: center;
    gap: 6px;
}
.f-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    border-radius: 8px;
    color: var(--text);
    font-size: 12px;
    text-decoration: none;
    transition: all 0.2s;
    cursor: pointer;
    .app-icon {
        color: var(--accent);
        opacity: 0.6;
        transition: opacity 0.2s;
    }
    &:hover {
        background: rgba(0, 229, 255, 0.06);
        color: var(--accent);
        .app-icon {
            opacity: 1;
        }
    }
}

@media (max-width: 640px) {
    .f-inner {
        flex-direction: column;
        align-items: flex-start;
        padding: 16px 24px;
    }
}
</style>
