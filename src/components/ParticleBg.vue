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

// 鼠标交互：粒子向鼠标连线并轻微吸引
const mouse = { x: 0, y: 0 }
let mouseActive = false
const LINK_DIST = 120 * DPR
const MOUSE_DIST = 170 * DPR

function onMouseMove(e: MouseEvent) {
    mouse.x = e.clientX * DPR
    mouse.y = e.clientY * DPR
    mouseActive = true
}

function onMouseLeave() {
    mouseActive = false
}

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
        // 靠近鼠标的粒子被轻微吸引，速度限幅避免失控
        if (mouseActive) {
            const dx = mouse.x - p.x
            const dy = mouse.y - p.y
            const d = Math.sqrt(dx * dx + dy * dy)
            if (d < MOUSE_DIST && d > 1) {
                const pull = 0.012 * (1 - d / MOUSE_DIST)
                p.vx += (dx / d) * pull * DPR
                p.vy += (dy / d) * pull * DPR
            }
        }
        // 限速
        const sp = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        const maxSp = 0.6 * DPR
        if (sp > maxSp) {
            p.vx = (p.vx / sp) * maxSp
            p.vy = (p.vy / sp) * maxSp
        }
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
            if (d < LINK_DIST) {
                ctx.beginPath()
                ctx.strokeStyle = p.c + (0.12 * (1 - d / LINK_DIST)).toFixed(3) + ')'
                ctx.lineWidth = DPR
                ctx.moveTo(p.x, p.y)
                ctx.lineTo(q.x, q.y)
                ctx.stroke()
            }
        }
        // 与鼠标的连线更亮，形成跟随感
        if (mouseActive) {
            const dx = p.x - mouse.x
            const dy = p.y - mouse.y
            const d = Math.sqrt(dx * dx + dy * dy)
            if (d < MOUSE_DIST) {
                ctx.beginPath()
                ctx.strokeStyle = 'rgba(0,229,255,' + (0.3 * (1 - d / MOUSE_DIST)).toFixed(3) + ')'
                ctx.lineWidth = DPR
                ctx.moveTo(p.x, p.y)
                ctx.lineTo(mouse.x, mouse.y)
                ctx.stroke()
            }
        }
    }
    raf = requestAnimationFrame(tick)
}

onMounted(() => {
    ctx = canvas.value!.getContext('2d')
    resize()
    // 用户偏好减少动效时不启动动画
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!reduced) {
        tick()
        window.addEventListener('mousemove', onMouseMove)
        document.addEventListener('mouseleave', onMouseLeave)
    }
    window.addEventListener('resize', resize)
})
onBeforeUnmount(() => {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', resize)
    window.removeEventListener('mousemove', onMouseMove)
    document.removeEventListener('mouseleave', onMouseLeave)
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
