<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { vReveal } from '@/directives/reveal'
import AppIcon from '@/components/AppIcon.vue'
import Hero3D from '@/components/Hero3D.vue'
import { works, timeline, stackGroups } from '@/data/site'

// 打字机
const typing = ref('')
const showCursor = ref(true)
const fullText = 'Hi, 我是 HY —— 一个 AI 全栈工程师'
let tid = 0
let cid = 0
// 模拟手打：每个字符随机延迟，标点后稍作停顿
function nextDelay(ch: string, nextCh?: string) {
    const base = 70 + Math.random() * 80
    if ('，。；：、'.includes(ch)) return base + 240
    if (ch === ' ') return base + 60
    // 偶尔来个「想一下」的停顿
    if (nextCh && Math.random() < 0.08) return base + 260
    return base
}
function startTyping() {
    let i = 0
    const step = () => {
        typing.value = fullText.slice(0, i)
        const ch = fullText[i - 1]
        const next = fullText[i]
        i++
        if (i <= fullText.length) {
            tid = window.setTimeout(step, nextDelay(ch, next))
        }
    }
    step()
    // 光标闪烁（块状）
    cid = window.setInterval(() => {
        showCursor.value = !showCursor.value
    }, 420)
}
onMounted(startTyping)
onBeforeUnmount(() => {
    clearTimeout(tid)
    clearInterval(cid)
})
// 数字滚动
const stats = [
    { num: 5, suffix: '+', label: '写代码的年头' },
    { num: 20, suffix: '+', label: '上线过的项目' },
    { num: 12, suffix: 'k', label: '组件库周下载' },
]
const statRefs = ref<(HTMLElement | null)[]>([])
function animateNum(el: HTMLElement, target: number, suffix: string) {
    const dur = 1200
    const start = performance.now()
    const tick = (now: number) => {
        const p = Math.min((now - start) / dur, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        el.textContent = Math.round(target * eased) + suffix
        if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
}
onMounted(() => {
    statRefs.value.forEach((el, i) => {
        if (!el) return
        const io = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    animateNum(el, stats[i].num, stats[i].suffix)
                    io.disconnect()
                }
            })
        })
        io.observe(el)
    })
})

// 工程理念
const principles = [
    {
        icon: 'monitor',
        title: '先把功能跑通',
        desc: '不追求一步到位。先有个能用的版本，再根据真实反馈迭代，比在白板上空想强一百倍。',
    },
    {
        icon: 'gear',
        title: '性能不是玄学',
        desc: '一个慢接口、一次多余的渲染，都会被监控抓住。量化、定位、再优化，别靠感觉调。',
    },
    {
        icon: 'book',
        title: '看源码很值',
        desc: 'Vue / Vite / LangChain 的源码我都翻过。真遇到坑，知道底层怎么跑，排查快很多。',
    },
    {
        icon: 'rocket',
        title: 'AI 要落地',
        desc: '不是接个 API 就叫 AI 应用。召回准不准、延迟低不低、bad case 能不能复盘，这些才难。',
    },
]

// 联系方式
const contacts = [
    { label: 'GitHub', handle: '@MrGao-hy', href: 'https://github.com/MrGao-hy', icon: 'grid' },
    { label: '邮箱', handle: '2036902768@qq.com', href: '2036902768@qq.com', icon: 'pencil' },
    { label: 'CSDN', handle: '@华玥', href: 'https://blog.csdn.net/weixin_68340504?type=blog', icon: 'book' },
]
</script>

<template>
    <!-- ===== Hero ===== -->
    <section class="hero">
        <Hero3D />
        <div class="orb orb-1"></div>
        <div class="orb orb-2"></div>
        <div class="hero-inner">
            <div class="badge">✦ Frontend × Full-Stack × AI</div>
            <h1 class="hero-title">
                <span class="gradient-text">古法编码</span>
                <span class="thin">，也</span>
                <span class="gradient-text">折腾 AI</span>
            </h1>
            <p class="hero-typed">{{ typing }}<span class="cursor" :class="{ on: showCursor }"></span></p>
            <div class="hero-actions">
                <router-link to="/works" class="btn btn-primary">看作品</router-link>
                <router-link to="/stack" class="btn btn-ghost">技术栈</router-link>
                <router-link to="/about" class="btn btn-ghost">关于我</router-link>
            </div>
            <div class="hero-stats">
                <div v-for="s in stats" :key="s.label" class="stat">
                    <div ref="statRefs" class="stat-num gradient-text">0{{ s.suffix }}</div>
                    <div class="stat-label">{{ s.label }}</div>
                </div>
            </div>
        </div>
        <div class="scroll-hint"><span></span>往下翻</div>
    </section>

    <!-- ===== Works preview ===== -->
    <section class="section">
        <h2 v-reveal class="section-title">做过的东西</h2>
        <div class="grid-3">
            <article
                v-for="(w, i) in works.slice(0, 6)"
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
                    <span class="work-tag">{{ w.tag }}</span>
                    <h3>{{ w.title }}</h3>
                    <p>{{ w.desc }}</p>
                    <div class="work-tech">
                        <span v-for="t in w.tech" :key="t">{{ t }}</span>
                    </div>
                    <span v-if="w.link.startsWith('http')">
                        <a :href="w.link" target="_blank" class="work-link">查看详情 →</a>
                    </span>
                    <router-link v-else :to="w.link" class="work-link">查看详情 →</router-link>
                </div>
            </article>
        </div>
        <div v-reveal class="more">
            <router-link to="/works" class="btn btn-ghost">看全部作品</router-link>
        </div>
    </section>

    <!-- ===== Principles ===== -->
    <section class="section">
        <h2 v-reveal class="section-title">我做事的方式</h2>
        <p v-reveal class="section-sub">干了这几年，攒下来的几条实在经验。</p>
        <div class="grid-4">
            <div
                v-for="(p, i) in principles"
                :key="p.title"
                v-reveal
                class="glass-card principle"
                :style="{ transitionDelay: i * 0.06 + 's' }"
            >
                <div class="principle-ic"><AppIcon :name="p.icon" /></div>
                <h3>{{ p.title }}</h3>
                <p>{{ p.desc }}</p>
            </div>
        </div>
    </section>

    <!-- ===== Timeline preview ===== -->
    <section class="section">
        <h2 v-reveal class="section-title">这些年</h2>
        <p v-reveal class="section-sub">从校招到现在，每一步都还算踏实。</p>
        <div class="tl-wrap">
            <div class="tl-line"></div>
            <div
                v-for="(t, i) in timeline.slice(0, 3)"
                :key="t.year"
                v-reveal
                class="tl-item"
                :class="{ left: i % 2 === 0 }"
            >
                <div class="tl-dot"></div>
                <div class="tl-card glass-card">
                    <span class="tl-year">{{ t.year }}</span>
                    <h4>{{ t.title }}</h4>
                    <small>{{ t.org }}</small>
                    <p>{{ t.desc }}</p>
                </div>
            </div>
        </div>
        <div v-reveal class="more">
            <router-link to="/timeline" class="btn btn-ghost">完整时间线</router-link>
        </div>
    </section>

    <!-- ===== Stack preview ===== -->
    <section class="section">
        <h2 v-reveal class="section-title">技术栈</h2>
        <p v-reveal class="section-sub">前端为主，后端能写，AI 这两年投入很多。</p>
        <div class="stack-grid">
            <div v-for="g in stackGroups" :key="g.title" v-reveal class="glass-card stack-col">
                <div class="stack-head">
                    <span class="stack-ic" :style="{ background: g.accent + '22', color: g.accent }"
                        ><AppIcon :name="g.icon"
                    /></span>
                    <h3>{{ g.title }}</h3>
                </div>
                <div v-for="it in g.items.slice(0, 3)" :key="it.name" class="bar-row">
                    <div class="bar-top">
                        <span>{{ it.name }}</span
                        ><span>{{ it.level }}%</span>
                    </div>
                    <div class="bar">
                        <div class="bar-fill" :style="{ width: it.level + '%', background: g.accent }"></div>
                    </div>
                </div>
            </div>
        </div>
        <div v-reveal class="more">
            <router-link to="/stack" class="btn btn-ghost">详细技能 & AI 知识</router-link>
        </div>
    </section>

    <!-- ===== Contact ===== -->
    <section class="section">
        <div v-reveal class="glass-card cta-card">
            <h2>聊一聊？</h2>
            <p>不管是合作、招人，还是单纯想讨论技术，都欢迎找我。回复一般挺快的。</p>
            <div class="contacts">
                <a v-for="c in contacts" :key="c.label" :href="c.href" class="contact-link">
                    <span class="contact-ic"><AppIcon :name="c.icon" /></span>
                    <span class="contact-label">{{ c.label }}</span>
                    <span class="contact-handle">{{ c.handle }}</span>
                </a>
            </div>
        </div>
    </section>
</template>

<style scoped lang="scss">
/* ===== Hero ===== */
.hero {
    position: relative;
    min-height: 92vh;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    padding: 80px 24px 40px;
}
.orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(90px);
    opacity: 0.5;
    animation: floatY 9s ease-in-out infinite;
    pointer-events: none;
}
.orb-1 {
    width: 460px;
    height: 460px;
    background: radial-gradient(circle, rgba(0, 229, 255, 0.5), transparent 70%);
    top: -120px;
    left: -80px;
}
.orb-2 {
    width: 520px;
    height: 520px;
    background: radial-gradient(circle, rgba(124, 92, 255, 0.45), transparent 70%);
    bottom: -160px;
    right: -120px;
    animation-delay: -4s;
}
.hero-inner {
    position: relative;
    z-index: 2;
    text-align: center;
    max-width: 820px;
}
.badge {
    display: inline-block;
    font-size: 12px;
    color: var(--accent);
    background: var(--accent-bg);
    border: 1px solid var(--border);
    padding: 6px 16px;
    border-radius: 999px;
    margin-bottom: 26px;
    letter-spacing: 1px;
    animation: fadeUp 0.7s both;
}
.hero-title {
    font-family: var(--heading);
    font-size: clamp(40px, 8vw, 84px);
    font-weight: 900;
    line-height: 1.05;
    margin: 0 0 22px;
    letter-spacing: 2px;
    animation: fadeUp 0.8s 0.1s both;
}
.hero-title .thin {
    font-weight: 300;
    color: var(--text-mute);
}
.hero-typed {
    font-family: var(--mono);
    font-size: clamp(15px, 2vw, 19px);
    color: var(--text-h);
    margin: 0 0 36px;
    min-height: 28px;
    animation: fadeUp 0.8s 0.2s both;
    letter-spacing: 0.5px;
}
.cursor {
    display: inline-block;
    width: 0.55em;
    height: 1.1em;
    margin-left: 4px;
    vertical-align: -0.18em;
    background: var(--accent);
    opacity: 0;
    transition: opacity 0.08s;
}
.cursor.on {
    opacity: 1;
}
.hero-actions {
    display: flex;
    gap: 14px;
    justify-content: center;
    flex-wrap: wrap;
    margin-bottom: 56px;
    animation: fadeUp 0.8s 0.3s both;
}
.btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 13px 28px;
    border-radius: 12px;
    font-weight: 600;
    font-size: 15px;
    cursor: pointer;
    transition:
        transform 0.25s,
        box-shadow 0.25s,
        background 0.25s,
        border-color 0.25s;
}
.btn-primary {
    background: var(--grad);
    color: #06121f;
    border: none;
    box-shadow: 0 8px 30px rgba(0, 229, 255, 0.3);
}
.btn-primary:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 40px rgba(0, 229, 255, 0.45);
    color: #06121f;
}
.btn-ghost {
    background: rgba(255, 255, 255, 0.03);
    color: var(--text-h);
    border: 1px solid var(--border);
}
.btn-ghost:hover {
    border-color: var(--border-glow);
    color: var(--text-h);
    transform: translateY(-3px);
}
.hero-stats {
    display: flex;
    gap: 48px;
    justify-content: center;
    flex-wrap: wrap;
    animation: fadeUp 0.8s 0.4s both;
}
.stat-num {
    font-family: var(--heading);
    font-size: 44px;
    font-weight: 900;
    line-height: 1;
}
.stat-label {
    color: var(--text-mute);
    font-size: 13px;
    margin-top: 8px;
}
.scroll-hint {
    position: absolute;
    bottom: 28px;
    left: 50%;
    transform: translateX(-50%);
    color: var(--text-mute);
    font-size: 11px;
    letter-spacing: 2px;
    text-transform: uppercase;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    z-index: 2;
}
.scroll-hint span {
    width: 22px;
    height: 34px;
    border: 2px solid var(--border);
    border-radius: 12px;
    position: relative;
}
.scroll-hint span::after {
    content: '';
    position: absolute;
    top: 7px;
    left: 50%;
    width: 4px;
    height: 7px;
    background: var(--accent);
    border-radius: 2px;
    transform: translateX(-50%);
    animation: scrollDot 1.6s infinite;
}
@keyframes scrollDot {
    0% {
        opacity: 0;
        transform: translate(-50%, 0);
    }
    40% {
        opacity: 1;
    }
    80%,
    100% {
        opacity: 0;
        transform: translate(-50%, 12px);
    }
}

/* ===== Grids ===== */
.grid-3 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 22px;
}
.grid-4 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 22px;
}
.more {
    text-align: center;
    margin-top: 36px;
}

/* ===== Work card ===== */
.work-cover {
    height: 150px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius) var(--radius) 0 0;
    position: relative;
    overflow: hidden;
}
.work-cover::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 30% 20%, rgba(255, 255, 255, 0.3), transparent 50%);
}
.work-icon {
    font-size: 56px;
    color: #fff;
    filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.3));
    transition: transform 0.4s;
}
.work:hover .work-icon {
    transform: scale(1.15) rotate(8deg);
}
.work-body {
    padding: 20px;
}
.work-tag {
    font-size: 12px;
    color: var(--accent);
    background: var(--accent-bg);
    padding: 3px 10px;
    border-radius: 999px;
}
.work-body h3 {
    margin: 12px 0 8px;
    color: var(--text-h);
    font-size: 19px;
}
.work-body p {
    margin: 0 0 14px;
    color: var(--text);
    font-size: 13.5px;
    line-height: 1.7;
}
.work-tech {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
}
.work-tech span {
    font-size: 11px;
    color: var(--text-mute);
    border: 1px solid var(--border);
    padding: 3px 9px;
    border-radius: 6px;
    font-family: var(--mono);
}

/* ===== Principles ===== */
.principle {
    padding: 28px 24px;
}
.principle-ic {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    font-size: 24px;
    background: var(--grad-soft);
    color: var(--accent);
    margin-bottom: 16px;
}
.principle h3 {
    color: var(--text-h);
    margin: 0 0 10px;
    font-size: 17px;
}
.principle p {
    color: var(--text);
    font-size: 13.5px;
    line-height: 1.7;
    margin: 0;
}

/* ===== Timeline ===== */
.tl-wrap {
    position: relative;
    padding: 40px 0 20px;
}
.tl-line {
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 2px;
    background: linear-gradient(var(--accent), var(--accent-2), transparent);
    transform: translateX(-50%);
}
.tl-item {
    position: relative;
    width: calc(50% - 32px);
    margin-left: calc(50% + 32px);
    margin-bottom: 40px;
}
.tl-item.left {
    margin-left: 0;
    margin-right: auto;
}
.tl-item:last-child {
    margin-bottom: 0;
}
.tl-dot {
    position: absolute;
    top: 12px;
    left: -41px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    border: 3px solid var(--accent);
    background: var(--bg);
    box-shadow: 0 0 0 4px rgba(0, 229, 255, 0.1);
    z-index: 1;
}
.tl-item.left .tl-dot {
    left: auto;
    right: -41px;
}
.tl-card {
    padding: 20px 22px;
}
.tl-year {
    font-family: var(--heading);
    color: var(--accent);
    font-weight: 800;
    font-size: 14px;
}
.tl-card h4 {
    margin: 8px 0 4px;
    color: var(--text-h);
    font-size: 17px;
}
.tl-card small {
    color: var(--text-mute);
}
.tl-card p {
    margin: 10px 0 0;
    font-size: 13.5px;
    line-height: 1.7;
}
@media (max-width: 720px) {
    .tl-line {
        left: 16px;
        transform: none;
    }
    .tl-item,
    .tl-item.left {
        width: calc(100% - 48px);
        margin-left: 48px;
        margin-right: 0;
        margin-bottom: 32px;
    }
    .tl-item.left .tl-dot,
    .tl-dot {
        left: -32px;
        right: auto;
    }
}

/* ===== Stack ===== */
.stack-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 22px;
}
.stack-col {
    padding: 24px;
}
.stack-head {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 18px;
}
.stack-ic {
    width: 42px;
    height: 42px;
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
    margin-bottom: 14px;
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
    width: 0;
    transition: width 1.1s cubic-bezier(0.22, 1, 0.36, 1);
}

/* ===== CTA / Contact ===== */
.cta-card {
    text-align: center;
    padding: 60px 24px;
}
.cta-card h2 {
    font-family: var(--heading);
    color: var(--text-h);
    margin: 0 0 12px;
    font-size: 30px;
}
.cta-card p {
    color: var(--text);
    margin: 0 0 32px;
}
.contacts {
    display: flex;
    gap: 16px;
    justify-content: center;
    flex-wrap: wrap;
}
.contact-link {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: 22px 30px;
    border: 1px solid var(--border);
    border-radius: 14px;
    min-width: 160px;
    transition:
        transform 0.25s,
        border-color 0.25s,
        box-shadow 0.25s;
}
.contact-link:hover {
    transform: translateY(-5px);
    border-color: var(--border-glow);
    box-shadow: var(--shadow-glow);
}
.contact-ic {
    color: var(--accent);
    font-size: 28px;
}
.contact-label {
    color: var(--text-h);
    font-weight: 600;
    font-size: 14px;
}
.contact-handle {
    color: var(--text-mute);
    font-size: 12px;
    font-family: var(--mono);
}
</style>
