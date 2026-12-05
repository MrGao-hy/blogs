<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import AppIcon from './AppIcon.vue'

const { t, locale } = useI18n()
const router = useRouter()

const open = ref(false)
const query = ref('')
const activeIndex = ref(0)
const inputEl = ref<HTMLInputElement | null>(null)
const toast = ref('')
let toastTimer = 0

interface Command {
    id: string
    icon: string
    label: string
    keywords?: string
    group: 'nav' | 'actions' | 'links'
    run: () => void
}

const commands = computed<Command[]>(() => [
    // ===== 导航 =====
    { id: 'home', icon: 'grid', label: t('nav.home'), group: 'nav', run: () => router.push('/') },
    { id: 'works', icon: 'pen', label: t('nav.works'), group: 'nav', run: () => router.push('/works') },
    { id: 'timeline', icon: 'book', label: t('nav.timeline'), group: 'nav', run: () => router.push('/timeline') },
    { id: 'stack', icon: 'wrench', label: t('nav.stack'), group: 'nav', run: () => router.push('/stack') },
    { id: 'about', icon: 'pencil', label: t('nav.about'), group: 'nav', run: () => router.push('/about') },
    {
        id: 'screen',
        icon: 'chart',
        label: t('palette.screen'),
        keywords: 'dashboard screen 大屏',
        group: 'nav',
        run: () => router.push('/screen'),
    },
    // ===== 快捷操作 =====
    {
        id: 'terminal',
        icon: 'monitor',
        label: t('palette.openTerminal'),
        keywords: 'terminal 终端 hy easter',
        group: 'actions',
        run: () => window.dispatchEvent(new CustomEvent('hy:terminal')),
    },
    {
        id: 'lang',
        icon: 'gear',
        label: t('palette.switchLang'),
        keywords: 'language i18n 语言 english 中文',
        group: 'actions',
        run: () => {
            locale.value = locale.value === 'zh-CN' ? 'en-US' : 'zh-CN'
            localStorage.setItem('lang', locale.value)
        },
    },
    {
        id: 'email',
        icon: 'mail',
        label: t('palette.copyEmail'),
        keywords: 'email copy 邮箱复制 mail',
        group: 'actions',
        run: () => {
            navigator.clipboard?.writeText('2036902768@qq.com')
            toast.value = t('palette.copied')
            clearTimeout(toastTimer)
            toastTimer = window.setTimeout(() => (toast.value = ''), 2000)
        },
    },
    // ===== 外部链接 =====
    {
        id: 'github',
        icon: 'github',
        label: 'GitHub @MrGao-hy',
        keywords: 'github 开源 repo',
        group: 'links',
        run: () => window.open('https://github.com/MrGao-hy', '_blank', 'noopener'),
    },
    {
        id: 'csdn',
        icon: 'book',
        label: 'CSDN @华玥',
        keywords: 'csdn 博客 blog 文章',
        group: 'links',
        run: () => window.open('https://blog.csdn.net/weixin_68340504', '_blank', 'noopener'),
    },
    {
        id: 'ui',
        icon: 'puzzle',
        label: 'HY Design UI',
        keywords: '组件库 uniapp ui npm open source',
        group: 'links',
        run: () => window.open('https://www.hy-design-uni.top/', '_blank', 'noopener'),
    },
])

const filtered = computed(() => {
    const q = query.value.trim().toLowerCase()
    if (!q) return commands.value
    return commands.value.filter(
        c =>
            c.label.toLowerCase().includes(q) ||
            (c.keywords ?? '').toLowerCase().includes(q) ||
            c.id.includes(q),
    )
})

// 按组展示
const groups = computed(() => {
    const order: Command['group'][] = ['nav', 'actions', 'links']
    return order
        .map(g => ({
            key: g,
            title: t(`palette.${g}`),
            items: filtered.value.filter(c => c.group === g),
        }))
        .filter(g => g.items.length > 0)
})

watch(query, () => (activeIndex.value = 0))

function flatIndex(c: Command) {
    return filtered.value.indexOf(c)
}

function move(step: number) {
    const len = filtered.value.length
    if (!len) return
    activeIndex.value = (activeIndex.value + step + len) % len
    nextTick(() => document.querySelector('.cmdk-item.on')?.scrollIntoView({ block: 'nearest' }))
}

function runCommand(c: Command) {
    c.run()
    close()
}

function runActive() {
    const item = filtered.value[activeIndex.value]
    if (item) runCommand(item)
}

function show() {
    open.value = true
    query.value = ''
    activeIndex.value = 0
    nextTick(() => inputEl.value?.focus())
}

function close() {
    open.value = false
}

function toggle() {
    open.value ? close() : show()
}

function onGlobalKeydown(e: KeyboardEvent) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        toggle()
    }
}

onMounted(() => window.addEventListener('keydown', onGlobalKeydown))
onBeforeUnmount(() => {
    window.removeEventListener('keydown', onGlobalKeydown)
    clearTimeout(toastTimer)
})
</script>

<template>
    <Teleport to="body">
        <Transition name="cmdk-fade">
            <div v-if="open" class="cmdk-overlay" @click.self="close">
                <div class="cmdk">
                    <div class="cmdk-input-row">
                        <AppIcon name="link" class="cmdk-search-ic" />
                        <input
                            ref="inputEl"
                            v-model="query"
                            class="cmdk-input"
                            :placeholder="t('palette.placeholder')"
                            spellcheck="false"
                            @keydown.down.prevent="move(1)"
                            @keydown.up.prevent="move(-1)"
                            @keydown.enter.prevent="runActive"
                            @keydown.esc.stop="close"
                        />
                        <span class="cmdk-esc">ESC</span>
                    </div>

                    <div class="cmdk-list">
                        <template v-for="g in groups" :key="g.key">
                            <div class="cmdk-group">{{ g.title }}</div>
                            <button
                                v-for="c in g.items"
                                :key="c.id"
                                type="button"
                                class="cmdk-item"
                                :class="{ on: flatIndex(c) === activeIndex }"
                                @mouseenter="activeIndex = flatIndex(c)"
                                @click="runCommand(c)"
                            >
                                <span class="cmdk-ic"><AppIcon :name="c.icon" /></span>
                                <span class="cmdk-label">{{ c.label }}</span>
                                <span class="cmdk-go">↵</span>
                            </button>
                        </template>
                        <div v-if="!filtered.length" class="cmdk-empty">{{ t('palette.noResults') }}</div>
                    </div>

                    <div class="cmdk-foot">{{ toast || t('palette.hint') }}</div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<style scoped lang="scss">
.cmdk-overlay {
    position: fixed;
    inset: 0;
    z-index: 120;
    background: rgba(4, 8, 16, 0.6);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding: 14vh 24px 0;
}
.cmdk {
    width: min(560px, 100%);
    border-radius: 16px;
    border: 1px solid var(--border-glow);
    background: rgba(10, 16, 30, 0.92);
    box-shadow: 0 24px 80px rgba(0, 0, 0, 0.55), var(--shadow-glow);
    overflow: hidden;
    display: flex;
    flex-direction: column;
}
.cmdk-input-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 18px;
    border-bottom: 1px solid var(--border);
}
.cmdk-search-ic {
    color: var(--accent);
    flex-shrink: 0;
}
.cmdk-input {
    flex: 1;
    background: transparent;
    border: none;
    outline: none;
    color: var(--text-h);
    font-size: 15px;
    font-family: var(--mono);

    &::placeholder {
        color: var(--text-mute);
    }
}
.cmdk-esc {
    font-size: 10px;
    color: var(--text-mute);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 3px 7px;
    font-family: var(--mono);
}
.cmdk-list {
    max-height: 46vh;
    overflow-y: auto;
    padding: 8px;
}
.cmdk-group {
    font-size: 11px;
    color: var(--text-mute);
    letter-spacing: 1px;
    text-transform: uppercase;
    padding: 10px 12px 6px;
}
.cmdk-item {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
    border: none;
    border-radius: 10px;
    background: transparent;
    color: var(--text);
    font-size: 14px;
    text-align: left;
    cursor: pointer;
    transition: background 0.15s, color 0.15s;
}
.cmdk-item.on {
    background: var(--accent-bg);
    color: var(--text-h);
}
.cmdk-ic {
    color: var(--accent);
    display: grid;
    place-items: center;
    width: 20px;
    flex-shrink: 0;
}
.cmdk-label {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.cmdk-go {
    color: var(--text-mute);
    font-size: 12px;
    opacity: 0;
    transition: opacity 0.15s;
}
.cmdk-item.on .cmdk-go {
    opacity: 1;
}
.cmdk-empty {
    padding: 28px 0;
    text-align: center;
    color: var(--text-mute);
    font-size: 13px;
}
.cmdk-foot {
    padding: 10px 18px;
    border-top: 1px solid var(--border);
    color: var(--text-mute);
    font-size: 11px;
    letter-spacing: 0.5px;
    min-height: 20px;
}
.cmdk-fade-enter-active,
.cmdk-fade-leave-active {
    transition: opacity 0.2s ease;
}
.cmdk-fade-enter-active .cmdk {
    transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}
.cmdk-fade-enter-from,
.cmdk-fade-leave-to {
    opacity: 0;
}
.cmdk-fade-enter-from .cmdk {
    transform: translateY(-12px) scale(0.98);
}
</style>
