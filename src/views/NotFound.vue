<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const router = useRouter()
const seconds = ref(5)
let timer = 0
onMounted(() => {
    timer = window.setInterval(() => {
        seconds.value--
        if (seconds.value <= 0) {
            clearInterval(timer)
            router.push('/')
        }
    }, 1000)
})
</script>

<template>
    <section class="nf">
        <div class="nf-code gradient-text">404</div>
        <h1>{{ t('notFound.title') }}</h1>
        <p>{{ t('notFound.desc') }} {{ t('notFound.countdown', { s: seconds }) }}</p>
        <router-link to="/" class="back">{{ t('common.backHome') }}</router-link>
    </section>
</template>

<style scoped lang="scss">
.nf {
    min-height: 70vh;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 40px 24px;
}
.nf-code {
    font-family: var(--heading);
    font-size: clamp(80px, 18vw, 180px);
    font-weight: 900;
    line-height: 1;
    animation: pulseGlow 2.5s ease-in-out infinite;
}
.nf h1 {
    color: var(--text-h);
    font-size: 28px;
    margin: 16px 0 10px;
}
.nf p {
    color: var(--text-mute);
    margin: 0 0 28px;
}
.back {
    padding: 12px 28px;
    border-radius: 12px;
    border: 1px solid var(--border);
    color: var(--text-h);
    transition: all 0.25s;
}
.back:hover {
    border-color: var(--border-glow);
    transform: translateY(-3px);
    box-shadow: var(--shadow-glow);
}
</style>
