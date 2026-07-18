<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'

const canvas = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D | null = null
let raf = 0
let w = 0
let h = 0
const DPR = Math.min(window.devicePixelRatio || 1, 2)

interface P {
    x: number
    y: number
    vx: number
    vy: number
    r: number
    c: string
}
let pts: P[] = []
const colors = ['rgba(0,229,255,', 'rgba(124,92,255,', 'rgba(255,77,141,']

function resize() {
    const c = canvas.value!
    w = c.width = window.innerWidth * DPR
    h = c.height = window.innerHeight * DPR
    c.style.width = window.innerWidth + 'px'
    c.style.height = window.innerHeight + 'px'
    const count = Math.min(90, Math.floor((window.innerWidth * window.innerHeight) / 18000))
    pts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35 * DPR,
        vy: (Math.random() - 0.5) * 0.35 * DPR,
        r: (Math.random() * 1.8 + 0.6) * DPR,
        c: colors[Math.floor(Math.random() * colors.length)],
    }))
}

function tick() {
    if (!ctx) return
    ctx.clearRect(0, 0, w, h)
    for (let i = 0; i < pts.length; i++) {
        const p = pts[i]
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.c + '0.8)'
        ctx.fill()
        for (let j = i + 1; j < pts.length; j++) {
            const q = pts[j]
            const dx = p.x - q.x
            const dy = p.y - q.y
            const d = Math.sqrt(dx * dx + dy * dy)
            if (d < 120 * DPR) {
                ctx.beginPath()
                ctx.strokeStyle = p.c + (0.12 * (1 - d / (120 * DPR))).toFixed(3) + ')'
                ctx.lineWidth = DPR
                ctx.moveTo(p.x, p.y)
                ctx.lineTo(q.x, q.y)
                ctx.stroke()
            }
        }
    }
    raf = requestAnimationFrame(tick)
}

onMounted(() => {
    ctx = canvas.value!.getContext('2d')
    resize()
    tick()
    window.addEventListener('resize', resize)
})
onBeforeUnmount(() => {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
})
</script>

<template>
    <canvas ref="canvas" class="particle-bg" aria-hidden="true"></canvas>
</template>

<style scoped lang="scss">
.particle-bg {
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    opacity: 0.7;
}
</style>
