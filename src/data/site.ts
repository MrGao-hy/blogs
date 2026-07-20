// ===== Works =====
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
        title: '企业知识库问答',
        tag: '全栈 / AI',
        desc: '给内部客服团队做的 RAG 问答系统。接入飞书文档和 Confluence，切分了 12 万条知识，首字延迟压到 800ms 以内，上线后客服工单平均处理时间下降 34%。',
        tech: ['Vue3', 'FastAPI', 'LangChain', 'PgVector'],
        link: '#',
        cover: 'linear-gradient(135deg,#00e5ff,#18e0c5)',
        icon: 'brain',
    },
    {
        title: '实时数据大屏',
        tag: '前端 / 移动端 / 组件',
        desc: '双十一作战室用的大屏。ECharts 3D 中国地图 + Three.js 粒子，WebSocket 推流，单屏稳定跑 72 小时不掉帧，峰值并发 4000+ QPS。',
        tech: ['Vue3', 'ECharts', 'Three.js', 'SSE'],
        link: '/screen',
        cover: '/public/work_2.png',
    },
    {
        title: '华玥组件库',
        tag: '前端 / 移动端 / 组件',
        desc: '基于 Uniapp + Vue3 + TypeScript 打造的现代化组件库，内置 80 + 高频通用组件；支持主题色一键切换、明暗模式自动适配，配套国际化多语言方案与 AI 友好型开发文档，带来极致流畅的开发体验。npm周下载 8k+',
        tech: ['Vue3', 'TypeScript', 'Vite', 'SCSS', 'uniApp'],
        link: 'https://www.hy-design-uni.top/',
        cover: '/public/work_3.png',
    },
    {
        title: 'HTML 制作小网页',
        tag: '前端 / 移动端 / 组件',
        desc: '独立开发毕业设计网站、展示型官网、趣味互动小游戏、活动营销H5。基于原生HTML、CSS3、JavaScript编写，无重型框架冗余，自适应多端，可快速交付简洁高效、交互流畅的小型网页项目。',
        tech: ['HTML', 'Css', 'JavaScript'],
        link: 'https://html.hy-design-uni.top/',
        cover: '/public/work_4.png',
    },
    {
        title: 'AI 图像生成工具',
        tag: 'AI / 创意',
        desc: '基于 SDXL + ControlNet 的内部作图工具。接了提示词增强和 LoRA 风格库，设计师出图效率提升约 3 倍，显存优化后单卡并发从 2 提到 5。',
        tech: ['Python', 'PyTorch', 'Diffusers', 'FastAPI'],
        link: '#',
        cover: 'linear-gradient(135deg,#18e0c5,#00e5ff)',
        icon: 'palette',
    },
    {
        title: '多人协作白板',
        tag: '前端 / 协同',
        desc: '用 Yjs + WebRTC 做的在线白板。多人画笔实时同步，断网能离线编辑、上线自动合并，最难搞的是笔迹冲突合并那块逻辑。',
        tech: ['Vue3', 'Yjs', 'WebRTC', 'Canvas'],
        link: '#',
        cover: 'linear-gradient(135deg,#3aa0ff,#18e0c5)',
        icon: 'pen',
    },
    {
        title: '埋点分析平台',
        tag: '全栈 / 数据',
        desc: '从前端 SDK 到查询后端整套埋点系统。日均 3 亿条事件，ClickHouse 存储，自助查询 P95 在 1.2s，做了漏斗和留存两个核心模型。',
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
        title: '高级前端 / AI 应用工程师',
        org: 'AI Studio Lab',
        desc: '步入 2026 年，各类 AI 开发工具百花齐放，借助 AI 快速生成整套系统已成行业常态。看到身边开发者依靠 AI 大幅缩短开发周期，我意识到 AI 辅助开发是未来必备能力，于是主动深耕 AI 应用开发相关知识。一方面学习 Dify 平台，掌握可视化工作流编排、RAG 知识库、智能 Agent 搭建，独立开发轻量化 AI 应用；另一方面熟练使用 Trae AI 原生 IDE，依托内置 Skill 技能包拆解开发任务，自然语言驱动快速搭建 Vue+TS 前端项目，实现需求到可运行代码的高效落地，完成传统开发到 AI 赋能开发的能力升级。',
        tags: ['Dify', 'Trae', 'AI开发', 'LLMOps', 'Skill智能体', 'RAG知识库', 'MCP'],
    },
    {
        year: '2024',
        title: '全栈工程师',
        org: 'FullStack Dev Lab',
        desc: '2024 年全网都在传 “前端已死”，行业焦虑扑面而来，我也真切感受到压力。只懂前端的单点技能，很难形成长期竞争力、走得更远。为了补齐短板、打通完整业务链路，我下定决心深耕后端，那一年从零啃后端知识，搭配自己熟悉的前端，独立完成了一套完整后台管理系统。',
        tags: ['Java', 'SpringBoot', 'SpringCloud', 'MyBatis-Plus', 'MySQL', 'Redis', 'Maven', 'JWT'],
    },
    {
        year: '2021',
        title: '前端工程师',
        org: 'Initial Dev Project',
        desc: '从一名前端零基础小白，一步一步啃知识点、敲代码，从零搭建出属于自己的第一款产品，全程独立完成开发直至正式上线，那份发自心底的激动与成就感，实在难以言喻。',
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
        title: '前端',
        icon: 'monitor',
        accent: '#00e5ff',
        items: [
            { name: 'Vue 3', level: 98, desc: 'Composition API、SSR、响应式原理，读过源码' },
            {
                name: 'UniApp',
                level: 99,
                desc: 'Vue3 跨端开发、easycom自动引入、小程序/App/H5三端兼容、组件库封装、分包优化',
            },
            { name: 'React', level: 85, desc: 'Hooks、函数组件、Next.js SSR、状态管理、高阶组件、React源码基础阅读' },
            { name: 'TypeScript', level: 95, desc: '泛型 / 条件类型 / 声明文件都写过' },
            { name: 'Axios', level: 92, desc: '请求拦截封装、Token鉴权、重试机制、接口统一错误处理、多服务地址适配' },
            {
                name: 'Vite / Webpack',
                level: 88,
                desc: '大型项目构建迁移、自定义插件/loader、分包策略、热更新、多环境打包配置',
            },
            {
                name: 'Pinia / Vuex',
                level: 98,
                desc: '模块化状态管理、持久化存储、业务状态抽离、跨组件数据共享、状态持久化插件',
            },
            {
                name: 'Eslint / Prettier',
                level: 96,
                desc: '团队统一规范、自定义校验规则、husky+lint-staged提交校验、TS/JS格式化配置',
            },
            { name: 'Three.js / WebGL', level: 70, desc: '做过 3D 大屏和粒子效果，懂 GLSL' },
            { name: 'ECharts', level: 88, desc: '3D 地图、自定义系列都折腾过' },
        ],
    },
    {
        title: '后端',
        icon: 'wrench',
        accent: '#10b981',
        items: [
            {
                name: 'Spring Boot',
                level: 88,
                desc: 'JDK17开发，全局异常处理、统一返回封装、多环境配置、拦截器/过滤器',
            },
            {
                name: 'MyBatis-Plus',
                level: 95,
                desc: '动态SQL、多表联查分页、Lambda条件构造器、主键精度处理、代码生成器',
            },
            { name: 'MySQL', level: 98, desc: '索引优化、事务隔离、分表思路、慢SQL排查、TinyInt/BigInt类型适配' },
            { name: 'Redis', level: 95, desc: '缓存热点数据、分布式锁、登录信息存储、限流、消息队列简易实现' },
            { name: 'JWT', level: 78, desc: 'RBAC权限模型、Token鉴权、接口权限过滤、门店数据隔离、多角色管控' },
            { name: 'Spring MVC', level: 84, desc: '请求参数校验、DTO/VO转换、文件上传下载、跨域配置、接口版本管理' },
            { name: 'Maven', level: 91, desc: '依赖冲突排查、多模块拆分、自定义打包配置、私服依赖管理' },
            { name: 'Linux & Nginx', level: 97, desc: '服务部署、日志排查、反向代理、静态资源托管、负载均衡基础配置' },
        ],
    },
    {
        title: 'AI 相关',
        icon: 'robot',
        accent: '#7c5cff',
        items: [
            { name: 'LLM 应用', level: 90, desc: 'Prompt、RAG、Agent 都落地过' },
            { name: 'LangChain / LlamaIndex', level: 86, desc: '编排、工具调用、记忆模块' },
            { name: 'PyTorch', level: 72, desc: '微调过 LoRA，做过推理优化' },
            { name: '向量数据库', level: 84, desc: 'PgVector / Milvus，调过召回' },
            { name: 'Stable Diffusion', level: 70, desc: 'ControlNet、LoRA 训练' },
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
        title: 'RAG 检索增强',
        icon: 'book',
        desc: '让模型能查私有数据，少说胡话。我在这块踩的坑最多。',
        points: ['文档切分很影响召回，语义切分 > 固定长度', '稠密向量 + BM25 混排，召回率高一截', 'Rerank 模型很值，Top-3 命中率能翻倍', '引用溯源要从前端到底层串起来'],
    },
    {
        title: 'Agent 与工具调用',
        icon: 'grid',
        desc: '让模型自己拆任务、调工具。比单轮问答复杂，也更有意思。',
        points: ['ReAct：先想再做，减少瞎调用', 'Function Calling 比 prompt 解析稳', '多 Agent 协作要管好状态和超时', '长任务记得加 checkpoint'],
    },
    {
        title: 'Prompt 工程',
        icon: 'pencil',
        desc: '同样模型，prompt 写法能差出两个档次的效果。',
        points: ['Few-shot 比纯讲规则管用', '复杂推理上 CoT / 自我反思', '角色和约束要明确，别让模型自由发挥', '输出 JSON 加 schema 约束更稳'],
    },
    {
        title: '微调与部署',
        icon: 'rocket',
        desc: '开源模型要能跑得动、跑得便宜，这块工程性强。',
        points: ['LoRA / QLoRA，单卡也能调', 'INT8/4 量化，显存省一半', 'vLLM 做 batch，吞吐量高很多', '流式输出用 SSE，体验差别很大'],
    },
    {
        title: '多模态',
        icon: 'palette',
        desc: '图文混排和生成，最近投入比较多精力的方向。',
        points: ['Vision 编码器 + projector 接 LLM', 'CLIP 做图文检索的底子', 'Diffusion 生图，ControlNet 控构图', 'OCR + VLM 处理表格和图表'],
    },
    {
        title: '评测与可观测',
        icon: 'chart',
        desc: '没有评测的 AI 应用都是玄学。线上得盯着。',
        points: ['建评测集，回归别靠感觉', 'LLM-as-judge 做离线打分', '线上埋点记全链路耗时和引用', 'bad case 要能一键回放'],
    },
]
