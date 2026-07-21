<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { vReveal } from '@/directives/reveal'
import type { Work } from '@/data/site'
import AppIcon from './AppIcon.vue'

const { t } = useI18n()

defineProps<{
    work: Work
    index: number
}>()
</script>

<template>
    <article v-reveal class="glass-card work" :style="{ transitionDelay: index * 0.06 + 's' }">
        <div class="work-cover">
            <a-image :src="work.cover"></a-image>
            <span class="work-tag">{{ t(work.tag) }}</span>
        </div>
        <div class="work-body">
            <h3>{{ t(work.title) }}</h3>
            <p>{{ t(work.desc) }}</p>
            <div class="work-tech">
                <span v-for="tech in work.tech" :key="tech">{{ tech }}</span>
            </div>
            <div class="work-link">
                <AppIcon name="link"></AppIcon>
                <span v-if="work.link.startsWith('http')">
                    <a :href="work.link" target="_blank">{{ t('common.viewDetail') }}</a>
                </span>
                <router-link v-else :to="work.link">{{ t('common.viewDetail') }}</router-link>
            </div>
        </div>
    </article>
</template>

<style scoped lang="scss">
.work {
    border-radius: var(--radius);
    overflow: hidden;
    transition:
        transform 0.3s,
        box-shadow 0.3s;
    &:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 30px rgba(0, 229, 255, 0.08);
    }
}
.work-cover {
    height: 190px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius) var(--radius) 0 0;
    position: relative;
    overflow: hidden;

    .work-tag {
        position: absolute;
        top: 12px;
        right: 12px;
        background: rgba(0, 0, 0, 0.35);
        color: #fff;
        font-size: 11px;
        padding: 4px 10px;
        border-radius: 999px;
        backdrop-filter: blur(6px);
    }
}
.work-cover::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.3), transparent 50%);
}
.work-body {
    padding: 22px;
}
.work-body h3 {
    color: var(--text-h);
    margin: 0 0 10px;
    font-size: 19px;
}
.work-body p {
    color: var(--text);
    font-size: 13.5px;
    margin: 0 0 14px;
}
.work-tech {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 16px;
}
.work-tech span {
    font-size: 11px;
    color: var(--text-mute);
    border: 1px solid var(--border);
    padding: 3px 9px;
    border-radius: 6px;
    font-family: var(--mono);
}
.work-link {
    color: var(--accent);
    font-size: 13px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 5px;
}
.work-link:hover {
    color: var(--text-h);
}
</style>
