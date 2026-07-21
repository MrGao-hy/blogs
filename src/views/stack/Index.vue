<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { vReveal } from '@/directives/reveal'
import AppIcon from '@/components/AppIcon.vue'
import { stackGroups, aiTopics } from '@/data/site'

const { t } = useI18n()
</script>

<template>
    <section class="hero-sm">
        <h1 v-reveal class="gradient-text">{{ t('stack.title') }}</h1>
        <p v-reveal>{{ t('stack.subtitle') }}</p>
    </section>

    <section class="section">
        <div class="stack-grid">
            <div v-for="g in stackGroups" :key="g.title" v-reveal class="glass-card stack-col">
                <div class="stack-head">
                    <span class="stack-ic" :style="{ background: g.accent + '22', color: g.accent }"
                        ><AppIcon :name="g.icon"
                    /></span>
                    <h3>{{ t(g.title) }}</h3>
                </div>
                <div v-for="it in g.items" :key="it.name" class="bar-row">
                    <div class="bar-top">
                        <span>{{ it.name }}</span
                        ><span>{{ it.level }}%</span>
                    </div>
                    <div class="bar">
                        <div class="bar-fill" :style="{ width: it.level + '%', background: g.accent }"></div>
                    </div>
                    <div class="bar-desc">{{ t(it.desc) }}</div>
                </div>
            </div>
        </div>
    </section>

    <section class="section">
        <h2 v-reveal class="section-title">{{ t('stack.aiTitle') }}</h2>
        <p v-reveal class="section-sub">{{ t('stack.aiSubtitle') }}</p>
        <div class="ai-grid">
            <article
                v-for="(a, i) in aiTopics"
                :key="a.title"
                v-reveal
                class="glass-card ai-card"
                :style="{ transitionDelay: i * 0.06 + 's' }"
            >
                <div class="ai-ic"><AppIcon :name="a.icon" /></div>
                <h3>{{ t(a.title) }}</h3>
                <p class="ai-desc">{{ t(a.desc) }}</p>
                <ul>
                    <li v-for="p in a.points" :key="p">{{ t(p) }}</li>
                </ul>
            </article>
        </div>
    </section>
</template>

<style scoped lang="scss">
.hero-sm {
    text-align: center;
    padding: 100px 24px 20px;
}
.hero-sm h1 {
    font-family: var(--heading);
    font-size: clamp(36px, 6vw, 56px);
    font-weight: 900;
    margin: 0 0 14px;
}
.hero-sm p {
    color: var(--text);
    font-size: 16px;
}
.stack-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
    gap: 22px;
}
.stack-col {
    padding: 26px;
}
.stack-head {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 22px;
}
.stack-ic {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    font-size: 22px;
}
.stack-head h3 {
    margin: 0;
    color: var(--text-h);
    font-size: 18px;
}
.bar-row {
    margin-bottom: 16px;
}
.bar-top {
    display: flex;
    justify-content: space-between;
    font-size: 13px;
    color: var(--text-h);
    margin-bottom: 6px;
}
.bar-top span:last-child {
    color: var(--text-mute);
    font-family: var(--mono);
}
.bar {
    height: 7px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 999px;
    overflow: hidden;
}
.bar-fill {
    height: 100%;
    border-radius: 999px;
    animation: growBar 1.2s 0.2s both;
}
.bar-desc {
    font-size: 12px;
    color: var(--text-mute);
    margin-top: 5px;
}
@keyframes growBar {
    from {
        width: 0;
    }
}
.ai-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 22px;
}
.ai-card {
    padding: 26px;
}
.ai-ic {
    font-size: 38px;
    margin-bottom: 12px;
}
.ai-card h3 {
    color: var(--text-h);
    margin: 0 0 8px;
    font-size: 19px;
}
.ai-desc {
    color: var(--text);
    font-size: 13.5px;
    margin: 0 0 14px;
}
.ai-card ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 8px;
}
.ai-card li {
    position: relative;
    padding-left: 22px;
    font-size: 13px;
    color: var(--text);
}
.ai-card li::before {
    content: '▸';
    position: absolute;
    left: 0;
    color: var(--accent);
}
</style>
