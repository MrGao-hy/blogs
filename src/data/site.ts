import type { IconName } from './icon'

// ===== Socials =====
export interface Social {
    label: string
    href: string
    icon: IconName
}

export const socials: Social[] = [
    { label: 'GitHub', href: 'https://github.com/MrGao-hy', icon: 'GithubOutlined' },
    { label: 'Email', href: 'mailto:2036922768@qq.com', icon: 'MailOutlined' },
    { label: 'QQ', href: '/', icon: 'QqOutlined' },
]

export interface Work {
    title: string
    tag: string
    desc: string
    tech: string[]
    link: string
    cover?: string
    icon?: string
}

export const works: Work[] = [
    {
        title: 'data.works.work1Title',
        tag: 'data.works.workTag1',
        desc: 'data.works.work1Desc',
        tech: ['Dify', 'MCP', 'PgVector', 'LLM'],
        link: 'http://60.168.129.9:2900/chat/JSllX0FsUuyFa40b',
        cover: '/work_1.png',
        icon: 'brain',
    },
    {
        title: 'data.works.work2Title',
        tag: 'data.works.workTag2',
        desc: 'data.works.work2Desc',
        tech: ['Vue3', 'ECharts', 'Three.js', 'SSE'],
        link: '/screen',
        cover: '/work_2.png',
    },
    {
        title: 'data.works.work3Title',
        tag: 'data.works.workTag2',
        desc: 'data.works.work3Desc',
        tech: ['Vue3', 'TypeScript', 'Vite', 'SCSS', 'uniApp'],
        link: 'https://www.hy-design-uni.top/',
        cover: '/work_3.png',
    },
    {
        title: 'data.works.work4Title',
        tag: 'data.works.workTag2',
        desc: 'data.works.work4Desc',
        tech: ['HTML', 'Css', 'JavaScript'],
        link: 'https://html.hy-design-uni.top/',
        cover: '/work_4.png',
    },
    {
        title: 'data.works.work5Title',
        tag: 'data.works.work5Tag',
        desc: 'data.works.work5Desc',
        tech: ['Python', 'PyTorch', 'Diffusers', 'FastAPI'],
        link: '#',
        cover: 'linear-gradient(135deg,#18e0c5,#00e5ff)',
        icon: 'palette',
    },
    {
        title: 'data.works.work6Title',
        tag: 'data.works.work6Tag',
        desc: 'data.works.work6Desc',
        tech: ['Vue3', 'Yjs', 'WebRTC', 'Canvas'],
        link: '#',
        cover: 'linear-gradient(135deg,#3aa0ff,#18e0c5)',
        icon: 'pen',
    },
    {
        title: 'data.works.work7Title',
        tag: 'data.works.work7Tag',
        desc: 'data.works.work7Desc',
        tech: ['Vue3', 'Go', 'ClickHouse', 'Kafka'],
        link: '#',
        cover: 'linear-gradient(135deg,#00e5ff,#3aa0ff)',
        icon: 'chart',
    },
]

// ===== Timeline =====
export interface TimelineItem {
    year: string
    title: string
    org: string
    desc: string
    tags: string[]
}

export const timeline: TimelineItem[] = [
    {
        year: '2026',
        title: 'data.timeline.t1Title',
        org: 'data.timeline.t1Org',
        desc: 'data.timeline.t1Desc',
        tags: ['Dify', 'Trae', 'AI开发', 'LLMOps', 'Skill智能体', 'RAG知识库', 'MCP'],
    },
    {
        year: '2024',
        title: 'data.timeline.t2Title',
        org: 'data.timeline.t2Org',
        desc: 'data.timeline.t2Desc',
        tags: ['Java', 'SpringBoot', 'SpringCloud', 'MyBatis-Plus', 'MySQL', 'Redis', 'Maven', 'JWT'],
    },
    {
        year: '2021',
        title: 'data.timeline.t3Title',
        org: 'data.timeline.t3Org',
        desc: 'data.timeline.t3Desc',
        tags: ['Vue3', 'UniApp', 'React', 'Css', 'HTML', 'Vite', 'Ts', 'Pinia', 'VueRouter', 'Axios'],
    },
]

// ===== Tech Stack =====
export interface StackItem {
    name: string
    level: number // 0-100
    desc: string
}

export interface StackGroup {
    title: string
    icon: string
    accent: string
    items: StackItem[]
}

export const stackGroups: StackGroup[] = [
    {
        title: 'data.stack.frontend',
        icon: 'monitor',
        accent: '#00e5ff',
        items: [
            { name: 'Vue 3', level: 98, desc: 'data.stack.items.vue3' },
            { name: 'UniApp', level: 99, desc: 'data.stack.items.uniapp' },
            { name: 'React', level: 85, desc: 'data.stack.items.react' },
            { name: 'TypeScript', level: 95, desc: 'data.stack.items.typescript' },
            { name: 'Axios', level: 92, desc: 'data.stack.items.axios' },
            { name: 'Vite / Webpack', level: 88, desc: 'data.stack.items.vite' },
            { name: 'Pinia / Vuex', level: 98, desc: 'data.stack.items.pinia' },
            { name: 'Eslint / Prettier', level: 96, desc: 'data.stack.items.eslint' },
            { name: 'Three.js / WebGL', level: 70, desc: 'data.stack.items.threejs' },
            { name: 'ECharts', level: 88, desc: 'data.stack.items.echarts' },
        ],
    },
    {
        title: 'data.stack.backend',
        icon: 'wrench',
        accent: '#10b981',
        items: [
            { name: 'Spring Boot', level: 88, desc: 'data.stack.items.springboot' },
            { name: 'MyBatis-Plus', level: 95, desc: 'data.stack.items.mybatis' },
            { name: 'MySQL', level: 98, desc: 'data.stack.items.mysql' },
            { name: 'Redis', level: 95, desc: 'data.stack.items.redis' },
            { name: 'JWT', level: 78, desc: 'data.stack.items.jwt' },
            { name: 'Spring MVC', level: 84, desc: 'data.stack.items.springmvc' },
            { name: 'Maven', level: 91, desc: 'data.stack.items.maven' },
            { name: 'Linux & Nginx', level: 97, desc: 'data.stack.items.linux' },
        ],
    },
    {
        title: 'data.stack.ai',
        icon: 'robot',
        accent: '#7c5cff',
        items: [
            { name: 'LLM 应用', level: 90, desc: 'data.stack.items.llm' },
            { name: 'LangChain / LlamaIndex', level: 86, desc: 'data.stack.items.langchain' },
            { name: 'PyTorch', level: 72, desc: 'data.stack.items.pytorch' },
            { name: '向量数据库', level: 84, desc: 'data.stack.items.vectordb' },
            { name: 'Stable Diffusion', level: 70, desc: 'data.stack.items.sd' },
        ],
    },
]

// ===== AI Knowledge =====
export interface AiTopic {
    title: string
    desc: string
    points: string[]
    icon: string
}

export const aiTopics: AiTopic[] = [
    {
        title: 'data.ai.rag.title',
        icon: 'book',
        desc: 'data.ai.rag.desc',
        points: ['data.ai.rag.points.0', 'data.ai.rag.points.1', 'data.ai.rag.points.2', 'data.ai.rag.points.3'],
    },
    {
        title: 'data.ai.agent.title',
        icon: 'grid',
        desc: 'data.ai.agent.desc',
        points: [
            'data.ai.agent.points.0',
            'data.ai.agent.points.1',
            'data.ai.agent.points.2',
            'data.ai.agent.points.3',
        ],
    },
    {
        title: 'data.ai.prompt.title',
        icon: 'pencil',
        desc: 'data.ai.prompt.desc',
        points: [
            'data.ai.prompt.points.0',
            'data.ai.prompt.points.1',
            'data.ai.prompt.points.2',
            'data.ai.prompt.points.3',
        ],
    },
    {
        title: 'data.ai.finetune.title',
        icon: 'rocket',
        desc: 'data.ai.finetune.desc',
        points: [
            'data.ai.finetune.points.0',
            'data.ai.finetune.points.1',
            'data.ai.finetune.points.2',
            'data.ai.finetune.points.3',
        ],
    },
    {
        title: 'data.ai.multimodal.title',
        icon: 'palette',
        desc: 'data.ai.multimodal.desc',
        points: [
            'data.ai.multimodal.points.0',
            'data.ai.multimodal.points.1',
            'data.ai.multimodal.points.2',
            'data.ai.multimodal.points.3',
        ],
    },
    {
        title: 'data.ai.eval.title',
        icon: 'chart',
        desc: 'data.ai.eval.desc',
        points: ['data.ai.eval.points.0', 'data.ai.eval.points.1', 'data.ai.eval.points.2', 'data.ai.eval.points.3'],
    },
]
