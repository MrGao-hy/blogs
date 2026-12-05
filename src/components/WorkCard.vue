<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { vReveal } from '@/directives/reveal'
import type { Work } from '@/data/site'
import AppIcon from './AppIcon.vue'

const { t } = useI18n()

const props = defineProps<{
    work: Work
    index: number
}>()

// cover 可能是图片路径，也可能是渐变色（无封面项目）
const isGradient = computed(() => props.work.cover?.startsWith('linear-gradient') ?? false)
const preview = ref(false)
</script>

<template>
    <article v-reveal class="glass-card work" :style="{ transitionDelay: index * 0.06 + 's' }">
        <div class="work-cover">
            <img
                v-if="!isGradient"
                :src="work.cover"
                :alt="t(work.title)"
                class="cover-img"
                loading="lazy"
                @click="preview = true"
            />
            <div v-else class="cover-fallback" :style="{ background: work.cover }">
                <AppIcon v-if="work.icon" :name="work.icon" size="44px" />
            </div>
            <span class="work-tag">{{ t(work.tag) }}</span>
        </div>
        <Teleport to="body">
            <Transition name="fade">
                <div v-if="preview" class="img-preview" @click="preview = false">
                    <img :src="work.cover" :alt="t(work.title)" />
                </div>
            </Transition>
        </Teleport>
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

    .cover-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        cursor: zoom-in;
        transition: transform 0.4s ease;
    }
    .cover-img:hover {
        transform: scale(1.04);
    }
    .cover-fallback {
        width: 100%;
        height: 100%;
        display: grid;
        place-items: center;
        color: rgba(255, 255, 255, 0.9);
    }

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
.img-preview {
    position: fixed;
    inset: 0;
    z-index: 100;
    background: rgba(4, 8, 16, 0.88);
    backdrop-filter: blur(8px);
    display: grid;
    place-items: center;
    cursor: zoom-out;

    img {
        max-width: min(92vw, 1200px);
        max-height: 86vh;
        border-radius: 12px;
        border: 1px solid var(--border);
        box-shadow: 0 24px 80px rgba(0, 0, 0, 0.6);
    }
}
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
    opacity: 0;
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
