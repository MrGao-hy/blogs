<script setup lang="ts">
import { vReveal } from '@/directives/reveal'
import AppIcon from '@/components/AppIcon.vue'

interface Fact {
    k: string
    v: string
    link?: string
}

const facts: Fact[] = [
    { k: '坐标', v: '合肥 / 远程都行' },
    { k: '当前', v: '高级前端 + AI 应用方向' },
    { k: '擅长', v: 'Vue 全家桶、可视化' },
    { k: '开源', v: '华玥组件库', link: 'https://www.hy-design-uni.top' },
    { k: '状态', v: '持续摸鱼中' },
    { k: '兴趣', v: '旅游、王者荣耀' },
]

const stack = ['Vue', 'React', 'TypeScript', 'Vite', 'Pinia', 'ECharts', 'Three.js', 'Node', 'Java', 'MySQL', 'Redis']
</script>

<template>
    <section class="hero-sm">
        <h1 v-reveal class="gradient-text">关于我</h1>
        <p v-reveal>几句话讲清楚我是谁、在做什么。</p>
    </section>

    <section class="section narrow">
        <div v-reveal class="glass-card about-card">
            <div class="avatar">
                <span class="gradient-text">HY</span>
            </div>
            <div class="about-text">
                <p>
                    我是 HY，一个写了 6 年多代码的工程师。最早做 Vue
                    后台，后来慢慢往全栈和可视化扩，最近两年把大半精力投到了 AI 应用上。
                </p>
                <p>
                    比起追新框架，我更喜欢把一件事做透：把一个慢接口优化到毫秒级、把组件库打磨到团队都爱用、把 RAG
                    的召回率一点点抠上去。这些事情不性感，但真上线了是真的有用。
                </p>
                <p>
                    工作之外我喜欢读源码——Vue 的响应式、Vite 的预构建、LangChain
                    的链式编排，都翻过。遇到问题能往底层看一眼，心里会踏实很多。
                </p>
                <p>这个博客是我自己手写的，没用任何模板。如果你也在折腾前端或者 AI，欢迎找我聊聊。</p>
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
                <span class="fact-k">{{ f.k }}</span>
                <div class="fact-v">
                    <span>{{ f.v }}</span>
                    <AppIcon v-if="f.link" name="link" class="fact-link-icon" />
                </div>
            </component>
        </div>

        <div v-reveal class="stack-cloud">
            <h3>日常技术栈</h3>
            <div class="chips">
                <span v-for="s in stack" :key="s" class="chip">{{ s }}</span>
            </div>
        </div>

        <div v-reveal class="glass-card now-card">
            <h3><AppIcon name="rocket" /> 现在在做什么</h3>
            <ul>
                <li>打造一个人的公司，开发一款爆款小程序</li>
                <li>持续维护开源项目“华玥组件库”</li>
                <li>坚持创作技术内容，通过博客、短视频分享开发实战经验</li>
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
