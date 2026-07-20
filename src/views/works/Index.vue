<script setup lang="ts">
import { ref } from 'vue'
import { vReveal } from '@/directives/reveal'
import { works } from '@/data/site'

const filter = ref('全部')
const tags = ['全部', ...Array.from(new Set(works.map(w => w.tag)))]
const filtered = ref(works)
function apply(t: string) {
    filter.value = t
    filtered.value = t === '全部' ? works : works.filter(w => w.tag === t)
}
</script>

<template>
    <section class="hero-sm">
        <h1 v-reveal class="gradient-text">作品展示</h1>
        <p v-reveal>每一个项目，都是一次从想法到交付的完整旅程。</p>
    </section>

    <section class="section">
        <div v-reveal class="filters">
            <button v-for="t in tags" :key="t" class="chip" :class="{ on: filter === t }" @click="apply(t)">
                {{ t }}
            </button>
        </div>

        <div class="grid-3">
            <article
                v-for="(w, i) in filtered"
                :key="w.title"
                v-reveal
                class="glass-card work"
                :style="{ transitionDelay: i * 0.06 + 's' }"
            >
                <div class="work-cover">
                    <a-image :src="w.cover"></a-image>
                    <span class="work-tag">{{ w.tag }}</span>
                </div>
                <div class="work-body">
                    <h3>{{ w.title }}</h3>
                    <p>{{ w.desc }}</p>
                    <div class="work-tech">
                        <span v-for="tch in w.tech" :key="tch">{{ tch }}</span>
                    </div>
                    <span v-if="w.link.startsWith('http')">
                        <a :href="w.link" target="_blank" class="work-link">查看详情 →</a>
                    </span>
                    <router-link v-else :to="w.link" class="work-link">查看详情 →</router-link>
                </div>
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
.filters {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    justify-content: center;
    margin-bottom: 40px;
}
.chip {
    padding: 8px 18px;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: transparent;
    color: var(--text);
    cursor: pointer;
    font-size: 13px;
    transition: all 0.25s;
}
.chip:hover {
    border-color: var(--border-glow);
    color: var(--text-h);
}
.chip.on {
    background: var(--grad);
    color: #06121f;
    border-color: transparent;
    font-weight: 600;
}
.grid-3 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 22px;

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
}
.work-link:hover {
    color: var(--text-h);
}
</style>
