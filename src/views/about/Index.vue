<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { vReveal } from '@/directives/reveal'
import AppIcon from '@/components/AppIcon.vue'

const { t } = useI18n()

interface Fact {
    k: string
    v: string
    link?: string
}

const facts: Fact[] = [
    { k: 'about.factLocation', v: 'about.factLocationVal' },
    { k: 'about.factCurrent', v: 'about.factCurrentVal' },
    { k: 'about.factStrength', v: 'about.factStrengthVal' },
    { k: 'about.factOpenSource', v: 'about.factOpenSourceVal', link: 'https://www.hy-design-uni.top' },
    { k: 'about.factStatus', v: 'about.factStatusVal' },
    { k: 'about.factHobby', v: 'about.factHobbyVal' },
]

const nowItems = computed(() => [t('about.now1'), t('about.now2'), t('about.now3')])

const stack = ['Vue', 'React', 'TypeScript', 'Vite', 'Pinia', 'ECharts', 'Three.js', 'Node', 'Java', 'MySQL', 'Redis']
</script>

<template>
    <section class="hero-sm">
        <h1 v-reveal class="gradient-text">{{ t('about.title') }}</h1>
        <p v-reveal>{{ t('about.subtitle') }}</p>
    </section>

    <section class="section narrow">
        <div v-reveal class="glass-card about-card">
            <div class="avatar">
                <span class="gradient-text">HY</span>
            </div>
            <div class="about-text">
                <p>{{ t('about.intro1') }}</p>
                <p>{{ t('about.intro2') }}</p>
                <p>{{ t('about.intro3') }}</p>
                <p>{{ t('about.intro4') }}</p>
            </div>
        </div>

        <div v-reveal class="facts">
            <component
                :is="f.link ? 'a' : 'div'"
                v-for="f in facts"
                :key="f.k"
                class="fact"
                :href="f.link"
                :target="f.link ? '_blank' : undefined"
                :rel="f.link ? 'noopener noreferrer' : undefined"
            >
                <span class="fact-k">{{ t(f.k) }}</span>
                <div class="fact-v">
                    <span>{{ t(f.v) }}</span>
                    <AppIcon v-if="f.link" name="link" class="fact-link-icon" />
                </div>
            </component>
        </div>

        <div v-reveal class="stack-cloud">
            <h3>{{ t('about.dailyStack') }}</h3>
            <div class="chips">
                <span v-for="s in stack" :key="s" class="chip">{{ s }}</span>
            </div>
        </div>

        <div v-reveal class="glass-card now-card">
            <h3><AppIcon name="rocket" /> {{ t('about.nowTitle') }}</h3>
            <ul>
                <li v-for="item in nowItems" :key="item">{{ item }}</li>
            </ul>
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
.narrow {
    max-width: 820px;
}
.about-card {
    display: flex;
    gap: 28px;
    padding: 36px;
    align-items: flex-start;
}
.avatar {
    flex-shrink: 0;
    width: 88px;
    height: 88px;
    border-radius: 22px;
    display: grid;
    place-items: center;
    background: var(--grad-soft);
    border: 1px solid var(--border);
    font-family: var(--heading);
    font-size: 32px;
    font-weight: 900;
}
.about-text p {
    color: var(--text);
    font-size: 15px;
    line-height: 1.9;
    margin: 0 0 14px;
}
.about-text p:last-child {
    margin-bottom: 0;
}
.facts {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 14px;
    margin: 22px 0;
}
.fact {
    display: flex;
    justify-content: space-between;
    padding: 14px 18px;
    border: 1px solid var(--border);
    border-radius: 12px;
    background: var(--bg-card);
}
.fact-k {
    color: var(--text-mute);
    font-size: 13px;
}
.fact-v {
    display: flex;
    align-items: center;
    gap: 4px;

    span {
        color: var(--text-h);
        font-size: 13px;
        font-weight: 600;
    }
}
.stack-cloud {
    margin: 22px 0;
}
.stack-cloud h3 {
    color: var(--text-h);
    font-size: 18px;
    margin: 0 0 16px;
}
.chips {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}
.chip {
    padding: 8px 16px;
    border: 1px solid var(--border);
    border-radius: 999px;
    color: var(--text);
    font-size: 13px;
    font-family: var(--mono);
    transition: all 0.25s;
    cursor: default;
}
.chip:hover {
    border-color: var(--border-glow);
    color: var(--text-h);
    transform: translateY(-2px);
}
.now-card {
    padding: 28px;
}
.now-card h3 {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--text-h);
    font-size: 18px;
    margin: 0 0 16px;
}
.now-card h3 :deep(svg) {
    color: var(--accent);
}
.now-card ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 12px;
}
.now-card li {
    position: relative;
    padding-left: 22px;
    color: var(--text);
    font-size: 14px;
    line-height: 1.7;
}
.now-card li::before {
    content: '▸';
    position: absolute;
    left: 0;
    color: var(--accent);
}
@media (max-width: 600px) {
    .about-card {
        flex-direction: column;
    }
}
</style>
