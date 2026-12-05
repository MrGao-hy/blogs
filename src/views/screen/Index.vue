<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref, reactive, nextTick, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Globe3D from '@/views/screen/components/Globe3D.vue'
import * as echarts from 'echarts/core'
import { LineChart, BarChart, RadarChart, GaugeChart, PieChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'

// 按需注册，避免全量引入 echarts
echarts.use([
    LineChart,
    BarChart,
    RadarChart,
    GaugeChart,
    PieChart,
    GridComponent,
    TooltipComponent,
    LegendComponent,
    CanvasRenderer,
])

const { t, locale } = useI18n()

// 当前时间
const clock = ref('')
let clockTimer = 0

// 指标跳动动画
const stats = reactive([
    { label: computed(() => t('screen.projectDelivered')), value: 0, target: 42 },
    { label: computed(() => t('screen.codeCommits')), value: 0, target: 3680 },
    { label: computed(() => t('screen.techStack')), value: 0, target: 18 },
    { label: computed(() => t('screen.teamCollab')), value: 0, target: 26 },
])

// chart 实例引用
const trendEl = ref<HTMLElement | null>(null)
const radarEl = ref<HTMLElement | null>(null)
const barEl = ref<HTMLElement | null>(null)
const gaugeEl = ref<HTMLElement | null>(null)
const donutEl = ref<HTMLElement | null>(null)
const rankEl = ref<HTMLElement | null>(null)

const instances: ReturnType<typeof echarts.init>[] = []

// 数字递增动画
function animateNumber(item: { value: number; target: number }, duration = 2000) {
    const start = performance.now()
    function tick(now: number) {
        const p = Math.min((now - start) / duration, 1)
        const ease = 1 - Math.pow(1 - p, 3)
        item.value = Math.round(item.target * ease)
        if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
}

function updateClock() {
    const d = new Date()
    clock.value =
        d.toLocaleDateString(locale.value === 'zh-CN' ? 'zh-CN' : 'en-US', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
        }) +
        '  ' +
        d.toLocaleTimeString(locale.value === 'zh-CN' ? 'zh-CN' : 'en-US', { hour12: false })
}

// ============ 公共图表主题色 ============
const C = {
    cyan: '#00e5ff',
    teal: '#18e0c5',
    blue: '#3aa0ff',
    purple: '#7c5cff',
    pink: '#ff4d8d',
    bg: 'transparent',
    border: 'rgba(0, 229, 255, 0.12)',
    text: '#8aa6c8',
    textH: '#e8f1ff',
    area: 'rgba(0, 229, 255, 0.08)',
}

function initCharts() {
    // ---- 趋势折线图 ----
    const trend = echarts.init(trendEl.value!)
    // months 是数组型 i18n 消息，t() 无法直接取，逐项索引取值
    const trendMonths = Array.from({ length: 12 }, (_, i) => t(`screen.months.${i}`))
    trend.setOption({
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(7,11,22,0.9)',
            borderColor: C.border,
            textStyle: { color: C.text, fontSize: 12 },
        },
        legend: {
            data: [t('screen.commits'), t('screen.mergeRequests')],
            top: 4,
            right: 0,
            textStyle: { color: C.text, fontSize: 11 },
            itemWidth: 14,
            itemHeight: 2,
        },
        grid: { top: 36, left: 4, right: 4, bottom: 4, containLabel: true },
        xAxis: {
            type: 'category',
            data: trendMonths,
            axisLine: { lineStyle: { color: C.border } },
            axisTick: { show: false },
            axisLabel: { color: C.text, fontSize: 10 },
        },
        yAxis: {
            type: 'value',
            splitLine: { lineStyle: { color: 'rgba(0,229,255,0.05)' } },
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: { color: C.text, fontSize: 10 },
        },
        series: [
            {
                name: '提交量',
                type: 'line',
                smooth: true,
                symbol: 'none',
                lineStyle: { color: C.cyan, width: 2 },
                areaStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: 'rgba(0,229,255,0.2)' },
                        { offset: 1, color: 'rgba(0,229,255,0)' },
                    ]),
                },
                data: [180, 220, 195, 340, 410, 380, 520, 490, 610, 580, 670, 720],
            },
            {
                name: '合并请求',
                type: 'line',
                smooth: true,
                symbol: 'none',
                lineStyle: { color: C.teal, width: 2 },
                areaStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: 'rgba(24,224,197,0.15)' },
                        { offset: 1, color: 'rgba(24,224,197,0)' },
                    ]),
                },
                data: [22, 28, 24, 45, 52, 48, 68, 62, 80, 75, 88, 95],
            },
        ],
        animationDuration: 2000,
        animationEasing: 'cubicOut',
    })
    instances.push(trend)

    // ---- 雷达图 ----
    const radar = echarts.init(radarEl.value)
    radar.setOption({
        tooltip: {
            backgroundColor: 'rgba(7,11,22,0.9)',
            borderColor: C.border,
            textStyle: { color: C.text, fontSize: 12 },
        },
        radar: {
            indicator: [
                { name: t('screen.radarFrontend'), max: 100 },
                { name: t('screen.radarBackend'), max: 100 },
                { name: t('screen.radarAI'), max: 100 },
                { name: t('screen.radarVisualization'), max: 100 },
                { name: t('screen.radarEngineering'), max: 100 },
                { name: t('screen.radarArchitecture'), max: 100 },
            ],
            shape: 'polygon',
            splitNumber: 4,
            axisName: { color: C.text, fontSize: 11 },
            splitLine: { lineStyle: { color: 'rgba(0,229,255,0.08)' } },
            splitArea: { areaStyle: { color: ['rgba(0,229,255,0.02)', 'rgba(0,229,255,0.04)'] } },
            axisLine: { lineStyle: { color: 'rgba(0,229,255,0.1)' } },
        },
        series: [
            {
                type: 'radar',
                data: [
                    {
                        value: [95, 82, 90, 88, 86, 78],
                        name: '能力值',
                        lineStyle: { color: C.cyan, width: 2 },
                        areaStyle: { color: 'rgba(0,229,255,0.12)' },
                        itemStyle: { color: C.cyan },
                    },
                ],
            },
        ],
        animationDuration: 1800,
    })
    instances.push(radar)

    // ---- 柱状图 ----
    const bar = echarts.init(barEl.value)
    bar.setOption({
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(7,11,22,0.9)',
            borderColor: C.border,
            textStyle: { color: C.text, fontSize: 12 },
        },
        grid: { top: 8, left: 4, right: 8, bottom: 4, containLabel: true },
        xAxis: {
            type: 'value',
            splitLine: { lineStyle: { color: 'rgba(0,229,255,0.05)' } },
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: { color: C.text, fontSize: 10 },
        },
        yAxis: {
            type: 'category',
            data: ['CSS', 'TypeScript', 'Go', 'Python', 'Vue', 'JavaScript'],
            axisLine: { lineStyle: { color: C.border } },
            axisTick: { show: false },
            axisLabel: { color: C.text, fontSize: 11 },
        },
        series: [
            {
                type: 'bar',
                barWidth: 10,
                itemStyle: {
                    borderRadius: [0, 4, 4, 0],
                    color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                        { offset: 0, color: 'rgba(0,229,255,0.3)' },
                        { offset: 1, color: C.cyan },
                    ]),
                },
                label: { show: true, position: 'right', color: C.text, fontSize: 10 },
                data: [85, 92, 78, 85, 95, 90],
            },
        ],
        animationDuration: 2000,
        animationEasing: 'cubicOut',
    })
    instances.push(bar)

    // ---- 仪表盘 ----
    const gauge = echarts.init(gaugeEl.value)
    gauge.setOption({
        series: [
            {
                type: 'gauge',
                startAngle: 220,
                endAngle: -40,
                min: 0,
                max: 100,
                radius: '90%',
                center: ['50%', '55%'],
                axisLine: {
                    lineStyle: {
                        width: 8,
                        color: [
                            [0.3, C.purple],
                            [0.7, C.teal],
                            [1, C.cyan],
                        ],
                    },
                },
                axisTick: { show: false },
                splitLine: { show: false },
                axisLabel: { show: false },
                pointer: { length: '55%', width: 3, itemStyle: { color: C.cyan } },
                anchor: { show: true, size: 6, itemStyle: { color: C.cyan } },
                detail: {
                    offsetCenter: [0, '72%'],
                    fontSize: 22,
                    fontWeight: 700,
                    fontFamily: 'Orbitron, monospace',
                    color: C.textH,
                    formatter: '{value}%',
                },
                title: { offsetCenter: [0, '92%'], fontSize: 11, color: C.text },
                data: [{ value: 87, name: '综合效率' }],
                animationDuration: 2500,
            },
        ],
    })
    instances.push(gauge)

    // ---- 环形图 ----
    const donut = echarts.init(donutEl.value)
    donut.setOption({
        tooltip: {
            trigger: 'item',
            backgroundColor: 'rgba(7,11,22,0.9)',
            borderColor: C.border,
            textStyle: { color: C.text, fontSize: 12 },
        },
        legend: {
            orient: 'vertical',
            right: 4,
            top: 'center',
            textStyle: { color: C.text, fontSize: 11 },
            itemWidth: 10,
            itemHeight: 10,
            itemGap: 10,
        },
        series: [
            {
                type: 'pie',
                radius: ['48%', '72%'],
                center: ['38%', '50%'],
                label: { show: false },
                emphasis: { label: { show: false } },
                itemStyle: { borderColor: 'rgba(7,11,22,0.6)', borderWidth: 2 },
                data: [
                    { value: 42, name: t('screen.frontendProject'), itemStyle: { color: C.cyan } },
                    { value: 28, name: t('screen.fullstackProject'), itemStyle: { color: C.teal } },
                    { value: 18, name: t('screen.aiProject'), itemStyle: { color: C.purple } },
                    { value: 8, name: t('screen.backendProject'), itemStyle: { color: C.blue } },
                    { value: 4, name: t('screen.otherProject'), itemStyle: { color: 'rgba(0,229,255,0.3)' } },
                ],
                animationType: 'expansion',
                animationDuration: 2000,
            },
        ],
    })
    instances.push(donut)

    // ---- 排行榜 ----
    const rank = echarts.init(rankEl.value)
    const rankData = [
        { name: t('screen.rankWork1'), val: 98, tech: 'RAG + Vue3' },
        { name: t('screen.rankWork2'), val: 92, tech: 'UniApp + TS' },
        { name: t('screen.rankWork3'), val: 88, tech: 'Three.js + ECharts' },
        { name: t('screen.rankWork4'), val: 85, tech: 'Go + gRPC' },
        { name: t('screen.rankWork5'), val: 82, tech: 'ClickHouse + Kafka' },
    ].sort((a, b) => a.val - b.val)
    rank.setOption({
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' },
            backgroundColor: 'rgba(7,11,22,0.9)',
            borderColor: C.border,
            textStyle: { color: C.text, fontSize: 12 },
        },
        grid: { top: 4, left: 4, right: 60, bottom: 4, containLabel: true },
        xAxis: {
            type: 'value',
            max: 100,
            splitLine: { lineStyle: { color: 'rgba(0,229,255,0.05)' } },
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: { color: C.text, fontSize: 10 },
        },
        yAxis: {
            type: 'category',
            data: rankData.map(d => d.name),
            axisLine: { show: false },
            axisTick: { show: false },
            axisLabel: { color: C.text, fontSize: 10, width: 90, overflow: 'truncate' },
        },
        series: [
            {
                type: 'bar',
                barWidth: 8,
                showBackground: true,
                backgroundStyle: { color: 'rgba(0,229,255,0.04)', borderRadius: 4 },
                itemStyle: {
                    borderRadius: [0, 4, 4, 0],
                    color: (params: any) => {
                        const colors = [C.cyan, C.teal, C.blue, C.purple, 'rgba(0,229,255,0.5)']
                        return colors[rankData.length - 1 - params.dataIndex] ?? C.cyan
                    },
                },
                label: {
                    show: true,
                    position: 'right',
                    color: C.text,
                    fontSize: 10,
                    formatter: (params: any) => rankData[params.dataIndex].tech,
                },
                data: rankData.map(d => d.val),
            },
        ],
        animationDuration: 2000,
        animationEasing: 'cubicOut',
    })
    instances.push(rank)
}

function handleResize() {
    instances.forEach(c => c.resize())
}

onMounted(() => {
    updateClock()
    clockTimer = window.setInterval(updateClock, 1000)

    // 等待 DOM 渲染完成后，确保容器有尺寸再初始化
    nextTick(() => {
        // 用 ResizeObserver 等待容器有实际尺寸
        const allEls = [trendEl, radarEl, barEl, gaugeEl, donutEl, rankEl]
        let ready = 0
        const check = () => {
            ready = allEls.filter(e => e.value && e.value.clientWidth > 0 && e.value.clientHeight > 0).length
            if (ready === allEls.length) {
                initCharts()
                stats.forEach((s, i) => setTimeout(() => animateNumber(s, 2200), i * 200))
            } else {
                requestAnimationFrame(check)
            }
        }
        requestAnimationFrame(check)
    })

    window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
    clearInterval(clockTimer)
    window.removeEventListener('resize', handleResize)
    instances.forEach(c => c.dispose())
})
</script>

<template>
    <div class="screen">
        <!-- 顶部栏 -->
        <header class="screen-header">
            <div class="header-left">
                <span class="header-dot"></span>
                <span class="header-tag">LIVE</span>
            </div>
            <div class="header-center">
                <h1 class="header-title">HY · DEV DASHBOARD</h1>
                <p class="header-sub">{{ t('screen.subtitle') }}</p>
            </div>
            <div class="header-right">
                <span class="header-clock">{{ clock }}</span>
            </div>
        </header>

        <!-- 主体三栏布局 -->
        <div class="screen-body">
            <!-- 左栏 -->
            <aside class="col col-left">
                <div class="panel">
                    <div class="panel-head">
                        <span class="panel-dot"></span>
                        <span class="panel-label">{{ t('screen.commitTrend') }}</span>
                    </div>
                    <div ref="trendEl" class="chart-box chart-trend"></div>
                </div>
                <div class="panel">
                    <div class="panel-head">
                        <span class="panel-dot"></span>
                        <span class="panel-label">语言使用分布</span>
                    </div>
                    <div ref="barEl" class="chart-box chart-bar"></div>
                </div>
                <div class="panel">
                    <div class="panel-head">
                        <span class="panel-dot"></span>
                        <span class="panel-label">综合效率评估</span>
                    </div>
                    <div ref="gaugeEl" class="chart-box chart-gauge"></div>
                </div>
            </aside>

            <!-- 中栏：3D 地球 -->
            <main class="col col-center">
                <div class="globe-area">
                    <Globe3D />
                    <div class="globe-labels">
                        <span class="globe-tag">{{ t('screen.globalNetwork') }}</span>
                    </div>
                </div>
                <!-- 底部数据指标 -->
                <div class="stats-row">
                    <div v-for="s in stats" :key="s.label" class="stat-card">
                        <span class="stat-value">{{ s.value.toLocaleString() }}</span>
                        <span class="stat-label">{{ s.label }}</span>
                    </div>
                </div>
            </main>

            <!-- 右栏 -->
            <aside class="col col-right">
                <div class="panel">
                    <div class="panel-head">
                        <span class="panel-dot"></span>
                        <span class="panel-label">能力雷达</span>
                    </div>
                    <div ref="radarEl" class="chart-box chart-radar"></div>
                </div>
                <div class="panel">
                    <div class="panel-head">
                        <span class="panel-dot"></span>
                        <span class="panel-label">项目类型占比</span>
                    </div>
                    <div ref="donutEl" class="chart-box chart-donut"></div>
                </div>
                <div class="panel">
                    <div class="panel-head">
                        <span class="panel-dot"></span>
                        <span class="panel-label">{{ t('screen.projectRank') }}</span>
                    </div>
                    <div ref="rankEl" class="chart-box chart-rank"></div>
                </div>
            </aside>
        </div>

        <!-- 底部装饰线 -->
        <footer class="screen-footer">
            <div class="footer-line"></div>
        </footer>
    </div>
</template>

<style scoped lang="scss">
// ============ 布局变量 ============
$gap: 14px;
$col-l: 22%;
$col-r: 22%;
$header-h: 72px;
$radius: 12px;
$glass-bg: rgba(7, 11, 22, 0.55);
$glass-border: rgba(0, 229, 255, 0.1);
$glow: rgba(0, 229, 255, 0.08);

.screen {
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    background:
        radial-gradient(1200px 600px at 80% 10%, rgba(24, 224, 197, 0.1), transparent 60%),
        radial-gradient(1000px 500px at 10% 80%, rgba(0, 229, 255, 0.1), transparent 55%),
        radial-gradient(600px 600px at 50% 50%, rgba(124, 92, 255, 0.05), transparent 70%), #050a18;
    font-family: var(--sans);
    color: #8aa6c8;
    display: flex;
    flex-direction: column;
}

// ============ 顶部 ============
.screen-header {
    height: $header-h;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 28px;
    border-bottom: 1px solid $glass-border;
    background: rgba(5, 10, 24, 0.6);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
}
.header-left,
.header-right {
    flex: 0 0 140px;
    display: flex;
    align-items: center;
}
.header-right {
    justify-content: flex-end;
}
.header-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #ff4d4d;
    box-shadow: 0 0 8px rgba(255, 77, 77, 0.6);
    animation: blink 2s ease-in-out infinite;
}
@keyframes blink {
    0%,
    100% {
        opacity: 1;
    }
    50% {
        opacity: 0.3;
    }
}
.header-tag {
    margin-left: 8px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 2px;
    color: #ff4d4d;
    font-family: var(--mono);
}
.header-center {
    text-align: center;
}
.header-title {
    margin: 0;
    font-family: var(--heading);
    font-size: 22px;
    font-weight: 900;
    letter-spacing: 4px;
    background: linear-gradient(120deg, #00e5ff 0%, #18e0c5 50%, #00e5ff 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: titleShimmer 4s linear infinite;
}
@keyframes titleShimmer {
    to {
        background-position: 200% center;
    }
}
.header-sub {
    margin: 2px 0 0;
    font-size: 11px;
    letter-spacing: 1px;
    color: rgba(138, 166, 200, 0.5);
}
.header-clock {
    font-family: var(--heading);
    font-size: 14px;
    font-weight: 600;
    color: var(--text-h);
    letter-spacing: 1px;
}

// ============ 三栏主体 ============
.screen-body {
    flex: 1;
    display: flex;
    gap: $gap;
    padding: $gap;
    min-height: 0;
}
.col {
    display: flex;
    flex-direction: column;
    gap: $gap;
    min-height: 0;
}
.col-left,
.col-right {
    flex: 0 0 $col-l;
}
.col-center {
    flex: 1;
    min-width: 0;
}

// ============ 面板卡片 ============
.panel {
    flex: 1;
    background: $glass-bg;
    border: 1px solid $glass-border;
    border-radius: $radius;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    min-height: 0;
    // 微妙入场动画
    animation: panelIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.col-left .panel:nth-child(1) {
    animation-delay: 0.1s;
}
.col-left .panel:nth-child(2) {
    animation-delay: 0.2s;
}
.col-left .panel:nth-child(3) {
    animation-delay: 0.3s;
}
.col-right .panel:nth-child(1) {
    animation-delay: 0.15s;
}
.col-right .panel:nth-child(2) {
    animation-delay: 0.25s;
}
.col-right .panel:nth-child(3) {
    animation-delay: 0.35s;
}
@keyframes panelIn {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
.panel-head {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 14px 6px;
    flex-shrink: 0;
}
.panel-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 6px rgba(0, 229, 255, 0.5);
}
.panel-label {
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.5px;
    color: var(--text-h);
}
.chart-box {
    flex: 1;
    min-height: 120px;
    width: 100%;
}

// ============ 中栏：地球 + 指标 ============
.globe-area {
    flex: 1;
    position: relative;
    border-radius: $radius;
    overflow: hidden;
    border: 1px solid $glass-border;
    background: radial-gradient(circle at center, rgba(0, 229, 255, 0.03), transparent 70%);
}
.globe-labels {
    position: absolute;
    bottom: 16px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 2;
    pointer-events: none;
}
.globe-tag {
    font-family: var(--heading);
    font-size: 11px;
    letter-spacing: 3px;
    color: rgba(0, 229, 255, 0.4);
    text-transform: uppercase;
}

.stats-row {
    display: flex;
    gap: $gap;
    margin-top: $gap;
    flex-shrink: 0;
}
.stat-card {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 14px 8px;
    background: $glass-bg;
    border: 1px solid $glass-border;
    border-radius: $radius;
    backdrop-filter: blur(8px);
    animation: panelIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.5s both;
    cursor: default;
    transition: border-color 0.3s;
    &:hover {
        border-color: rgba(0, 229, 255, 0.25);
    }
}
.stat-value {
    font-family: var(--heading);
    font-size: 26px;
    font-weight: 900;
    color: var(--text-h);
    letter-spacing: 1px;
}
.stat-label {
    font-size: 11px;
    color: var(--text);
    margin-top: 4px;
    letter-spacing: 0.5px;
}

// ============ 底部装饰 ============
.screen-footer {
    flex-shrink: 0;
    padding: 0 28px 12px;
}
.footer-line {
    height: 1px;
    background: linear-gradient(
        90deg,
        transparent,
        $glass-border 20%,
        rgba(0, 229, 255, 0.2) 50%,
        $glass-border 80%,
        transparent
    );
}

// ============ 响应式 ============
@media (max-width: 1100px) {
    .col-left,
    .col-right {
        flex: 0 0 26%;
    }
}
@media (max-width: 860px) {
    .screen-body {
        flex-direction: column;
        overflow-y: auto;
    }
    .col-left,
    .col-right {
        flex: none;
        flex-direction: row;
        overflow-x: auto;
    }
    .col-left .panel,
    .col-right .panel {
        min-width: 280px;
    }
    .col-center {
        min-height: 60vh;
    }
    .stats-row {
        flex-wrap: wrap;
    }
    .stat-card {
        min-width: calc(50% - 7px);
    }
}
</style>
