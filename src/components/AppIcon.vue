<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ name: string; size?: number | string }>()

const paths: Record<string, string> = {
    // social
    github: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22',
    mail: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2Zm16 2l-8 5-8-5',
    // works
    brain: 'M9.5 3A2.5 2.5 0 0 0 7 5.5v.5a3 3 0 0 0-2 2.83V10a3 3 0 0 0 .5 1.67A3 3 0 0 0 5 17a3 3 0 0 0 2 2.83V20a2 2 0 0 0 2 2h2V3.5A.5.5 0 0 0 10.5 3h-1Zm5 0A2.5 2.5 0 0 1 17 5.5v.5a3 3 0 0 1 2 2.83V10a3 3 0 0 1-.5 1.67A3 3 0 0 1 19 17a3 3 0 0 1-2 2.83V20a2 2 0 0 1-2 2h-2V3.5a.5.5 0 0 1 .5-.5h1Z',
    chart: 'M3 3v18h18M7 15l3-4 3 3 5-7',
    puzzle: 'M10 3h4a1 1 0 0 1 1 1v2.2a2.5 2.5 0 1 1 0 4.6V13a1 1 0 0 1-1 1h-2.2a2.5 2.5 0 1 0-4.6 0H5a1 1 0 0 1-1-1V9.8a2.5 2.5 0 1 0 0-4.6V4a1 1 0 0 1 1-1Z',
    gear: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm9 4-2.1.6a6.8 6.8 0 0 1-.5 1.3l1.1 1.9-1.4 1.4-1.9-1.1a6.8 6.8 0 0 1-1.3.5L13.4 21h-2l-.6-2.1a6.8 6.8 0 0 1-1.3-.5l-1.9 1.1-1.4-1.4 1.1-1.9a6.8 6.8 0 0 1-.5-1.3L4.6 13h-2',
    palette:
        'M12 3a9 9 0 1 0 0 18c1 0 1.7-.8 1.7-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.1 0-.9.8-1.7 1.7-1.7H16a5 5 0 0 0 5-5c0-3.9-4-7.3-9-7.3Zm-5 9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm4 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z',
    pen: 'M14.7 4.3a2.4 2.4 0 0 1 3.4 3.4L8.6 17.2 4 18.4l1.2-4.6L14.7 4.3Z',
    // stack groups
    monitor: 'M3 4h18v12H3V4Zm0 14h18M10 20h4',
    wrench: 'M14.7 6.3a4 4 0 0 0-5.3 5.2L3 18l3 3 6.5-6.5a4 4 0 0 0 5.2-5.3l-2.3 2.3-2-2 2.3-2.3Z',
    robot: 'M12 2a2 2 0 0 1 2 2v1h2a3 3 0 0 1 3 3v3a5 5 0 0 1-10 0V8a3 3 0 0 1 3-3h.5V4a1.5 1.5 0 0 1 1-1.5V2ZM8 19h8M9 14.5h.01M15 14.5h.01',
    // ai topics
    book: 'M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4V4Zm16 0h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8V4Z',
    grid: 'M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z',
    pencil: 'M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3ZM14 6l3 3',
    rocket: 'M5 15c-1 2-1 4-1 4s2 0 4-1m-3-3a16 16 0 0 1 8-11c4 0 6 2 6 6a16 16 0 0 1-11 8l-3-3Zm9-5a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
    link: 'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.5-1.5',
}

const d = computed(() => paths[props.name] ?? '')
const sz = computed(() => (props.size ? (typeof props.size === 'number' ? props.size + 'px' : props.size) : '1em'))
</script>

<template>
    <svg
        class="app-icon"
        :width="sz"
        :height="sz"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.7"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
    >
        <path :d="d" />
    </svg>
</template>

<style scoped lang="scss">
.app-icon {
    display: inline-block;
    flex-shrink: 0;
}
</style>
