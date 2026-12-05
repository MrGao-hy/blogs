<script setup lang="ts">
import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

const { locale } = useI18n()
const router = useRouter()

const open = ref(false)
const input = ref('')
const inputEl = ref<HTMLInputElement | null>(null)
const bodyEl = ref<HTMLElement | null>(null)

interface Line {
    kind: 'cmd' | 'out' | 'ok'
    text: string
}
const lines = ref<Line[]>([])

// 终端文案（按语言切换）
const TXT: Record<string, Record<string, string>> = {
    'zh-CN': {
        banner1: 'HY OS v6.2.0 — 个人终端已就绪',
        banner2: "输入 'help' 查看可用命令。",
        help: "可用命令：\n  about    我是谁\n  stack    技术栈\n  works    打开作品页\n  stack页  打开技术栈页\n  contact  联系方式\n  clear    清屏\n  exit     关闭终端",
        whoami: 'HY —— AI 全栈工程师：Vue3 / TS / 可视化 / AI 应用',
        about: '写了 6 年多代码，前端为主、后端能写、AI 落地。开源组件库「华玥」作者，这个博客也是我手写的。',
        stack: 'Vue3 · TS · UniApp · Three.js · ECharts · SpringBoot · MySQL · Redis · LangChain · PyTorch',
        contact:
            'GitHub: github.com/MrGao-hy\nEmail:  2036902768@qq.com\nCSDN:   blog.csdn.net/weixin_68340504',
        notFound: "命令不存在：{cmd}（试试 'help'）",
        bye: 'bye, 欢迎常来玩 ~',
    },
    'en-US': {
        banner1: 'HY OS v6.2.0 — personal terminal ready',
        banner2: "Type 'help' to see available commands.",
        help: "Available commands:\n  about    who am I\n  stack    tech stack\n  works    open works page\n  contact  contact info\n  clear    clear screen\n  exit     close terminal",
        whoami: 'HY — AI full-stack engineer: Vue3 / TS / visualization / AI apps',
        about: '6+ years of coding. Frontend first, backend capable, shipping AI apps. Author of the open-source "HY Design UI" component library — and this blog is hand-coded too.',
        stack: 'Vue3 · TS · UniApp · Three.js · ECharts · SpringBoot · MySQL · Redis · LangChain · PyTorch',
        contact:
            'GitHub: github.com/MrGao-hy\nEmail:  2036902768@qq.com\nCSDN:   blog.csdn.net/weixin_68340504',
        notFound: "command not found: {cmd} (try 'help')",
        bye: 'bye, come back anytime ~',
    },
}

function txt(key: string) {
    return TXT[locale.value]?.[key] ?? TXT['zh-CN'][key]
}

function pushLine(kind: Line['kind'], text: string) {
    lines.value.push({ kind, text })
    nextTick(scrollBottom)
}

function pushLines(text: string) {
    text.split('\n').forEach(l => lines.value.push({ kind: 'out', text: l }))
    nextTick(scrollBottom)
}

function scrollBottom() {
    if (bodyEl.value) bodyEl.value.scrollTop = bodyEl.value.scrollHeight
}

function showTerminal() {
    open.value = true
    lines.value = []
    input.value = ''
    pushLine('ok', txt('banner1'))
    setTimeout(() => pushLine('out', txt('banner2')), 350)
    nextTick(() => inputEl.value?.focus())
}

function close() {
    open.value = false
}

function exec(raw: string) {
    pushLine('cmd', raw)
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return
    switch (cmd) {
        case 'help':
            pushLines(txt('help'))
            break
        case 'whoami':
            pushLine('out', txt('whoami'))
            break
        case 'about':
            pushLine('out', txt('about'))
            break
        case 'stack':
            pushLine('out', txt('stack'))
            break
        case 'contact':
            pushLines(txt('contact'))
            break
        case 'works':
            close()
            router.push('/works')
            break
        case 'stack页':
        case 'stackpage':
            close()
            router.push('/stack')
            break
        case 'clear':
            lines.value = []
            break
        case 'exit':
            pushLine('ok', txt('bye'))
            setTimeout(close, 400)
            break
        default:
            pushLine('out', txt('notFound').replace('{cmd}', cmd))
    }
}

function submit() {
    exec(input.value)
    input.value = ''
}

// 连续输入 "hy" 唤出终端（忽略输入框与组合输入法状态）
let buffer = ''
function onGlobalKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape' && open.value) {
        close()
        return
    }
    if (open.value || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return
    const target = e.target as HTMLElement | null
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return
    if (/^[a-zA-Z]$/.test(e.key)) {
        buffer = (buffer + e.key.toLowerCase()).slice(-4)
        if (buffer.endsWith('hy')) {
            buffer = ''
            showTerminal()
        }
    }
}

// 供命令面板调用
function onPaletteEvent() {
    showTerminal()
}

onMounted(() => {
    window.addEventListener('keydown', onGlobalKeydown)
    window.addEventListener('hy:terminal', onPaletteEvent)
})
onBeforeUnmount(() => {
    window.removeEventListener('keydown', onGlobalKeydown)
    window.removeEventListener('hy:terminal', onPaletteEvent)
})
</script>

<template>
    <Teleport to="body">
        <Transition name="term-pop">
            <div v-if="open" class="term-overlay" @click.self="close">
                <div class="term">
                    <div class="term-head">
                        <span class="dot dot-r"></span>
                        <span class="dot dot-y"></span>
                        <span class="dot dot-g"></span>
                        <span class="term-title">hy@blog: ~</span>
                        <button type="button" class="term-x" aria-label="close" @click="close">×</button>
                    </div>
                    <div ref="bodyEl" class="term-body" @click="inputEl?.focus()">
                        <div v-for="(l, i) in lines" :key="i" class="term-line" :class="l.kind">
                            <span v-if="l.kind === 'cmd'" class="prompt">hy@blog ~ $ </span>{{ l.text }}
                        </div>
                        <div class="term-input-row">
                            <span class="prompt">hy@blog ~ $ </span>
                            <input
                                ref="inputEl"
                                v-model="input"
                                class="term-input"
                                spellcheck="false"
                                autocomplete="off"
                                @keydown.enter.prevent="submit"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<style scoped lang="scss">
.term-overlay {
    position: fixed;
    inset: 0;
    z-index: 130;
    background: rgba(2, 6, 12, 0.7);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
}
.term {
    width: min(680px, 100%);
    border-radius: 14px;
    border: 1px solid rgba(0, 229, 255, 0.25);
    background: rgba(2, 8, 14, 0.96);
    box-shadow: 0 30px 90px rgba(0, 0, 0, 0.65), 0 0 40px rgba(0, 229, 255, 0.08);
    overflow: hidden;
}
.term-head {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 14px;
    border-bottom: 1px solid rgba(0, 229, 255, 0.12);
    background: rgba(255, 255, 255, 0.03);
}
.dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
}
.dot-r {
    background: #ff5f57;
}
.dot-y {
    background: #febc2e;
}
.dot-g {
    background: #28c840;
}
.term-title {
    flex: 1;
    text-align: center;
    color: #8aa6c8;
    font-family: var(--mono);
    font-size: 12px;
    letter-spacing: 1px;
}
.term-x {
    background: none;
    border: none;
    color: #8aa6c8;
    font-size: 18px;
    line-height: 1;
    cursor: pointer;
    padding: 0 4px;

    &:hover {
        color: #e8f1ff;
    }
}
.term-body {
    height: min(420px, 60vh);
    overflow-y: auto;
    padding: 18px;
    font-family: var(--mono);
    font-size: 13px;
    line-height: 1.8;
    cursor: text;
}
.term-line {
    white-space: pre-wrap;
    word-break: break-all;
    color: #b7d4f0;
    animation: termIn 0.25s ease both;
}
.term-line.cmd {
    color: #e8f1ff;
}
.term-line.ok {
    color: #18e0c5;
}
.prompt {
    color: #00e5ff;
}
.term-input-row {
    display: flex;
    align-items: center;
}
.term-input {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    color: #e8f1ff;
    font-family: var(--mono);
    font-size: 13px;
    caret-color: #00e5ff;
}
@keyframes termIn {
    from {
        opacity: 0;
        transform: translateY(4px);
    }
}
.term-pop-enter-active,
.term-pop-leave-active {
    transition: opacity 0.22s ease;
}
.term-pop-enter-active .term {
    transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
}
.term-pop-enter-from,
.term-pop-leave-to {
    opacity: 0;
}
.term-pop-enter-from .term {
    transform: translateY(18px) scale(0.97);
}
</style>
