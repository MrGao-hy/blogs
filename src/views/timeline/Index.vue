<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { vReveal } from '@/directives/reveal'
import { timeline } from '@/data/site'

const { t } = useI18n()
</script>

<template>
    <section class="hero-sm">
        <h1 v-reveal class="gradient-text">{{ t('timeline.title') }}</h1>
        <p v-reveal>{{ t('timeline.subtitle') }}</p>
    </section>

    <section class="section tl-section">
        <ol class="timeline">
            <li
                v-for="(item, i) in timeline"
                :key="item.year"
                v-reveal
                class="tl-node"
                :style="{ transitionDelay: i * 0.08 + 's' }"
            >
                <div class="tl-rail">
                    <span class="tl-dot"></span>
                    <span class="tl-year">{{ item.year }}</span>
                </div>
                <div class="tl-card glass-card">
                    <div class="tl-head">
                        <h3>{{ t(item.title) }}</h3>
                        <span class="tl-org">{{ t(item.org) }}</span>
                    </div>
                    <p>{{ t(item.desc) }}</p>
                    <div class="tl-tags">
                        <span v-for="tag in item.tags" :key="tag">{{ tag }}</span>
                    </div>
                </div>
            </li>
        </ol>
    </section>
</template>

<style scoped lang="scss">
.hero-sm {
    text-align: center;
    padding: 100px 24px 20px;

    h1 {
        font-family: var(--heading);
        font-size: clamp(36px, 6vw, 56px);
        font-weight: 900;
        margin: 0 0 14px;
    }
    p {
        color: var(--text);
        font-size: 16px;
    }
}

.tl-section {
    max-width: 880px;
}

.timeline {
    list-style: none;
    margin: 0;
    padding: 0;
    position: relative;
}

// 左侧竖线
.timeline::before {
    content: '';
    position: absolute;
    left: 120px;
    top: 6px;
    bottom: 6px;
    width: 2px;
    background: linear-gradient(var(--accent), var(--accent-2) 60%, transparent);
    border-radius: 2px;
}

.tl-node {
    position: relative;
    display: flex;
    align-items: flex-start;
    margin-bottom: 34px;

    &:last-child {
        margin-bottom: 0;
    }
}

.tl-rail {
    flex: 0 0 120px;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding-right: 22px;
    min-height: 48px;
}

.tl-year {
    font-family: var(--heading);
    font-size: 18px;
    font-weight: 800;
    color: var(--text-h);
    letter-spacing: 0.5px;
}

// 圆点：跨在竖线上
.tl-dot {
    position: absolute;
    right: -7px;
    top: 50%;
    transform: translateY(-50%);
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: var(--bg);
    border: 3px solid var(--accent);
    box-shadow: 0 0 0 4px rgba(0, 229, 255, 0.12);
    transition:
        box-shadow 0.3s,
        transform 0.3s;
    z-index: 2;
}

.tl-node:hover .tl-dot {
    box-shadow: 0 0 0 6px rgba(0, 229, 255, 0.2);
    transform: translateY(-50%) scale(1.15);
}

.tl-card {
    flex: 1;
    margin-left: 26px;
    padding: 20px 24px;
}

.tl-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 10px;

    h3 {
        margin: 0;
        color: var(--text-h);
        font-size: 17px;
    }
}

.tl-org {
    color: var(--accent);
    font-size: 12px;
    font-family: var(--mono);
}

.tl-card p {
    margin: 0 0 14px;
    color: var(--text);
    font-size: 13.5px;
    line-height: 1.7;
}

.tl-tags {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;

    span {
        font-size: 11px;
        color: var(--accent);
        background: var(--accent-bg);
        border: 1px solid var(--border);
        padding: 3px 10px;
        border-radius: 999px;
        font-family: var(--mono);
    }
}

// 响应式：窄屏竖线靠左，年份缩小
@media (max-width: 720px) {
    .timeline::before {
        left: 14px;
    }
    .tl-rail {
        flex-basis: auto;
        position: absolute;
        left: 0;
        top: 2px;
        padding-right: 0;
    }
    .tl-year {
        font-size: 13px;
        color: var(--text-mute);
        writing-mode: vertical-rl;
    }
    .tl-dot {
        right: auto;
        left: 8px;
    }
    .tl-card {
        margin-left: 44px;
    }
}
</style>
