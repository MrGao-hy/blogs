<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { vReveal } from '@/directives/reveal'
import { works } from '@/data/site'
import WorkCard from '@/components/WorkCard.vue'

const { t } = useI18n()
const defaultAll = computed(() => t('common.all'))
const filter = ref(defaultAll.value)
console.log(works)

const tags = computed(() => [defaultAll.value, ...Array.from(new Set(works.map(w => w.tag)))])
const filtered = ref(works)
function apply(tag: string) {
    filter.value = tag
    filtered.value = tag === defaultAll.value ? works : works.filter(w => w.tag === tag)
}
</script>

<template>
    <section class="hero-sm">
        <h1 v-reveal class="gradient-text">{{ t('works.title') }}</h1>
        <p v-reveal>{{ t('works.subtitle') }}</p>
    </section>

    <section class="section">
        <div v-reveal class="filters">
            <button v-for="tag in tags" :key="tag" class="chip" :class="{ on: filter === tag }" @click="apply(tag)">
                {{ t(tag) }}
            </button>
        </div>

        <div class="grid-3">
            <WorkCard v-for="(w, i) in filtered" :key="w.title" :work="w" :index="i"></WorkCard>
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
}
</style>
