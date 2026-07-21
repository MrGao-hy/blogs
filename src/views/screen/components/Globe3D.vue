<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import * as THREE from 'three'

const mount = ref<HTMLDivElement | null>(null)
let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene
let camera: THREE.PerspectiveCamera
let raf = 0
const mouse = { x: 0, y: 0, tx: 0, ty: 0 }

// 城市节点 [经度, 纬度, 名称]
const cities: [number, number, string][] = [
    // === 中国 ===
    [116.4, 39.9, '北京'],
    [121.5, 31.2, '上海'],
    [113.3, 23.1, '广州'],
    [114.1, 22.3, '深圳'],
    [104.1, 30.6, '成都'],
    [120.2, 30.3, '杭州'],
    [108.9, 34.3, '西安'],
    [106.5, 29.5, '重庆'],
    [113.3, 22.8, '武汉'],
    [118.8, 32.1, '南京'],
    // === 日韩 ===
    [139.7, 35.7, '东京'],
    [126.9, 37.5, '首尔'],
    [135.5, 34.7, '大阪'],
    // === 东南亚 ===
    [100.5, 13.75, '曼谷'],
    [103.85, 1.35, '新加坡'],
    [106.7, 10.8, '胡志明'],
    [121.0, 14.6, '马尼拉'],
    [107.0, -6.2, '雅加达'],
    [101.7, 3.1, '吉隆坡'],
    // === 南亚 ===
    [77.2, 28.6, '新德里'],
    [72.9, 19.1, '孟买'],
    [88.4, 22.6, '加尔各答'],
    [79.9, 6.9, '科伦坡'],
    [85.3, 27.7, '加德满都'],
    [90.4, 23.8, '达卡'],
    // === 中亚/西亚 ===
    [66.96, 39.65, '塔什干'],
    [71.4, 51.1, '阿斯塔纳'],
    [44.4, 33.3, '巴格达'],
    [35.2, 31.8, '安曼'],
    [51.4, 35.7, '德黑兰'],
    [55.3, 25.3, '迪拜'],
    [46.7, 24.6, '利雅得'],
    [36.3, 33.5, '大马士革'],
    [35.5, 33.9, '贝鲁特'],
    [29.0, 41.0, '伊斯坦布尔'],
    [42.5, 42.3, '第比利斯'],
    // === 欧洲 ===
    [-0.1, 51.5, '伦敦'],
    [2.35, 48.86, '巴黎'],
    [13.4, 52.5, '柏林'],
    [12.5, 41.9, '罗马'],
    [-3.7, 40.4, '马德里'],
    [4.9, 52.4, '阿姆斯特丹'],
    [23.7, 37.97, '雅典'],
    [21.0, 52.2, '华沙'],
    [30.5, 50.5, '基辅'],
    [14.4, 50.1, '布拉格'],
    [16.4, 48.2, '维也纳'],
    [19.0, 47.5, '布达佩斯'],
    [18.1, 59.3, '斯德哥尔摩'],
    [10.7, 59.9, '奥斯陆'],
    [24.9, 60.2, '赫尔辛基'],
    [38.0, 56.0, '莫斯科'],
    [49.1, 55.8, '乌法'],
    [82.9, 55.0, '新西伯利亚'],
    [135.0, 48.5, '哈巴罗夫斯克'],
    [-9.1, 38.7, '里斯本'],
    [-6.3, 53.3, '都柏林'],
    [5.4, 43.3, '马赛'],
    [9.2, 45.5, '米兰'],
    [6.1, 50.8, '科隆'],
    [2.2, 48.9, '里昂'],
    [37.6, 55.75, '莫斯科'],
    // === 非洲 ===
    [31.2, 30.0, '开罗'],
    [3.4, 6.5, '拉各斯'],
    [36.8, -1.3, '内罗毕'],
    [28.0, -26.2, '约翰内斯堡'],
    [32.6, 0.3, '坎帕拉'],
    [-7.6, 33.6, '卡萨布兰卡'],
    [10.2, 36.8, '突尼斯'],
    [9.0, 38.7, '亚的斯亚贝巴'],
    [47.0, -18.9, '塔那那利佛'],
    // === 北美 ===
    [-74.0, 40.7, '纽约'],
    [-118.2, 34.1, '洛杉矶'],
    [-87.6, 41.9, '芝加哥'],
    [-122.4, 37.8, '旧金山'],
    [-95.4, 29.8, '休斯顿'],
    [-77.0, 38.9, '华盛顿'],
    [-79.4, 43.7, '多伦多'],
    [-99.1, 19.4, '墨西哥城'],
    [-73.9, 45.5, '蒙特利尔'],
    [-104.9, 39.7, '丹佛'],
    [-71.1, 42.4, '波士顿'],
    [-83.0, 42.3, '底特律'],
    // === 南美 ===
    [-43.2, -22.9, '里约热内卢'],
    [-46.6, -23.5, '圣保罗'],
    [-58.4, -34.6, '布宜诺斯艾利斯'],
    [-77.0, -12.0, '利马'],
    [-74.1, 4.7, '波哥大'],
    [-66.6, 10.5, '加拉加斯'],
    [-70.7, -33.4, '圣地亚哥'],
    [-92.1, 14.6, '危地马拉'],
    // === 大洋洲 ===
    [151.2, -33.9, '悉尼'],
    [144.9, -37.8, '墨尔本'],
    [174.8, -41.3, '惠灵顿'],
    [166.9, -29.0, '努美阿'],
    [147.2, -9.5, '莫尔兹比港'],
]

// 弧线连接 [起点索引, 终点索引]
// 索引: 北京0 上海1 广州2 深圳3 成都4 杭州5 西安6 重庆7 武汉8 南京9
//       东京10 首尔11 大阪12
//       曼谷13 新加坡14 胡志明15 马尼拉16 雅加达17 吉隆坡18
//       新德里19 孟买20 加尔各答21 科伦坡22 加德满都23 达卡24
//       塔什干25 阿斯塔纳26 巴格达27 安曼28 德黑兰29 迪拜30 利雅得31 大马士革32 贝鲁特33 伊斯坦布尔34
//       伦敦35 巴黎36 柏林37 罗马38 马德里39 阿姆斯特丹40 雅典41 华沙42 基辅43 布拉格44 维也纳45 布达佩斯46 斯德哥尔摩47 奥斯陆48 赫尔辛基49 莫斯科50 乌法51 新西伯利亚52 哈巴罗夫斯克53 里斯本54 都柏林55 马赛56 米兰57 科隆58 里昂59
//       开罗60 拉各斯61 内罗毕62 约翰内斯堡63 坎帕拉64 卡萨布兰卡65 突尼斯66 亚的斯亚贝巴67 塔那那利佛68
//       纽约69 洛杉矶70 芝加哥71 旧金山72 休斯顿73 华盛顿74 多伦多75 墨西哥城76 蒙特利尔77 丹佛78 波士顿79 底特律80
//       里约81 圣保罗82 布宜诺斯艾利斯83 利马84 波哥大85 加拉加斯86 圣地亚哥87 危地马拉88
//       悉尼89 墨尔本90 惠灵顿91 努美阿92 莫尔兹比港93
const arcs: [number, number][] = [
    // 中国内部
    [0, 1],
    [0, 7],
    [1, 5],
    [2, 3],
    [0, 9],
    [4, 7],
    // 中国 → 日韩
    [0, 10],
    [1, 10],
    [1, 11],
    [0, 11],
    // 中国 → 东南亚
    [2, 14],
    [5, 13],
    [3, 15],
    [1, 16],
    [0, 13],
    // 东南亚内部
    [14, 18],
    [15, 14],
    [17, 14],
    // 中国 → 南亚
    [0, 19],
    [4, 19],
    [0, 23],
    // 南亚 → 中东
    [19, 29],
    [20, 30],
    [19, 27],
    // 中东 → 欧洲
    [34, 36],
    [30, 27],
    [28, 35],
    // 欧洲内部
    [35, 36],
    [36, 37],
    [37, 38],
    [35, 40],
    [36, 38],
    [40, 37],
    [45, 44],
    [42, 43],
    [35, 47],
    [37, 42],
    [50, 35],
    // 欧洲 → 北美
    [35, 69],
    [36, 74],
    [40, 75],
    [38, 74],
    // 北美内部
    [69, 70],
    [69, 71],
    [69, 74],
    [70, 72],
    [69, 75],
    [69, 79],
    // 北美 → 南美
    [69, 82],
    [74, 83],
    [70, 87],
    [73, 84],
    // 中国 → 大洋洲
    [1, 89],
    [5, 89],
    [0, 89],
    // 大洋洲内部
    [89, 90],
    [89, 91],
    // 中国 → 俄罗斯
    [0, 50],
    [0, 53],
    [50, 52],
    // 非洲连接
    [60, 35],
    [60, 36],
    [63, 62],
    // 中国 → 非洲
    [0, 60],
    [1, 62],
]

function latLngToVec3(lat: number, lng: number, r: number): THREE.Vector3 {
    const phi = (90 - lat) * (Math.PI / 180)
    const theta = (lng + 180) * (Math.PI / 180)
    return new THREE.Vector3(
        -r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
    )
}

function init() {
    const el = mount.value!
    const w = el.clientWidth
    const h = el.clientHeight

    scene = new THREE.Scene()
    camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 200)
    camera.position.set(0, 2, 14)

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(w, h)
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)

    const group = new THREE.Group()
    scene.add(group)

    const R = 5

    // ---- 经纬线 ----
    const gridMat = new THREE.LineBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.06 })
    // 纬线
    for (let lat = -60; lat <= 60; lat += 30) {
        const pts: THREE.Vector3[] = []
        const phi = (90 - lat) * (Math.PI / 180)
        for (let i = 0; i <= 72; i++) {
            const theta = (i / 72) * Math.PI * 2
            pts.push(
                new THREE.Vector3(
                    -R * Math.sin(phi) * Math.cos(theta),
                    R * Math.cos(phi),
                    R * Math.sin(phi) * Math.sin(theta)
                )
            )
        }
        const geo = new THREE.BufferGeometry().setFromPoints(pts)
        group.add(new THREE.Line(geo, gridMat))
    }
    // 经线
    for (let lng = 0; lng < 360; lng += 30) {
        const pts: THREE.Vector3[] = []
        const theta = (lng + 180) * (Math.PI / 180)
        for (let i = 0; i <= 72; i++) {
            const phi = (i / 72) * Math.PI
            pts.push(
                new THREE.Vector3(
                    -R * Math.sin(phi) * Math.cos(theta),
                    R * Math.cos(phi),
                    R * Math.sin(phi) * Math.sin(theta)
                )
            )
        }
        const geo = new THREE.BufferGeometry().setFromPoints(pts)
        group.add(new THREE.Line(geo, gridMat))
    }

    // ---- 半透明球面 ----
    const sphereGeo = new THREE.SphereGeometry(R * 0.995, 48, 48)
    const sphereMat = new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        transparent: true,
        opacity: 0.015,
        depthWrite: false,
    })
    group.add(new THREE.Mesh(sphereGeo, sphereMat))

    // ---- 外发光环 ----
    const glowGeo = new THREE.SphereGeometry(R * 1.12, 32, 32)
    const glowMat = new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        transparent: true,
        opacity: 0.02,
        side: THREE.BackSide,
        depthWrite: false,
    })
    group.add(new THREE.Mesh(glowGeo, glowMat))

    // ---- 城市节点 ----
    const dotGroup = new THREE.Group()
    const cityPositions: THREE.Vector3[] = []
    cities.forEach(([lng, lat]) => {
        const p = latLngToVec3(lat, lng, R * 1.01)
        cityPositions.push(p)
        const dotGeo = new THREE.SphereGeometry(0.06, 8, 8)
        const dotMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff })
        const dot = new THREE.Mesh(dotGeo, dotMat)
        dot.position.copy(p)
        dotGroup.add(dot)

        // 脉冲环
        const ringGeo = new THREE.RingGeometry(0.08, 0.14, 16)
        const ringMat = new THREE.MeshBasicMaterial({
            color: 0x00e5ff,
            transparent: true,
            opacity: 0.4,
            side: THREE.DoubleSide,
            depthWrite: false,
        })
        const ring = new THREE.Mesh(ringGeo, ringMat)
        ring.position.copy(p)
        ring.lookAt(new THREE.Vector3(0, 0, 0))
        ;(ring as any)._isRing = true
        dotGroup.add(ring)
    })
    group.add(dotGroup)

    // ---- 弧线 ----
    const arcGroup = new THREE.Group()
    arcs.forEach(([fromIdx, toIdx]) => {
        const from = cityPositions[fromIdx]
        const to = cityPositions[toIdx]
        if (!from || !to) return
        const mid = new THREE.Vector3().addVectors(from, to).multiplyScalar(0.5)
        const dist = from.distanceTo(to)
        mid.normalize().multiplyScalar(R + dist * 0.28)

        const curve = new THREE.QuadraticBezierCurve3(from, mid, to)
        const arcPts = curve.getPoints(40)
        const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPts)
        const arcMat = new THREE.LineBasicMaterial({
            color: 0x18e0c5,
            transparent: true,
            opacity: 0.35,
        })
        const line = new THREE.Line(arcGeo, arcMat)
        ;(line as any)._from = from
        ;(line as any)._to = to
        ;(line as any)._mid = mid
        arcGroup.add(line)
    })
    group.add(arcGroup)

    // ---- 飞行光点 ----
    const flyGroup = new THREE.Group()
    const flyDots: {
        mesh: THREE.Mesh
        from: THREE.Vector3
        mid: THREE.Vector3
        to: THREE.Vector3
        t: number
        speed: number
    }[] = []
    arcs.forEach(([fromIdx, toIdx]) => {
        const from = cityPositions[fromIdx]
        const to = cityPositions[toIdx]
        const arcLine = arcGroup.children[fromIdx]
        if (!from || !to || !arcLine) return
        const mid = (arcLine as any)._mid as THREE.Vector3
        const flyGeo = new THREE.SphereGeometry(0.04, 6, 6)
        const flyMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff })
        const flyMesh = new THREE.Mesh(flyGeo, flyMat)
        flyGroup.add(flyMesh)
        flyDots.push({
            mesh: flyMesh,
            from,
            mid,
            to,
            t: Math.random(),
            speed: 0.003 + Math.random() * 0.004,
        })
    })
    group.add(flyGroup)

    // ---- 外围粒子 ----
    const pCount = 200
    const pGeo = new THREE.BufferGeometry()
    const pPos = new Float32Array(pCount * 3)
    for (let i = 0; i < pCount; i++) {
        const r2 = R * 1.4 + Math.random() * 3
        const theta = Math.random() * Math.PI * 2
        const phi = Math.random() * Math.PI
        pPos[i * 3] = -r2 * Math.sin(phi) * Math.cos(theta)
        pPos[i * 3 + 1] = r2 * Math.cos(phi)
        pPos[i * 3 + 2] = r2 * Math.sin(phi) * Math.sin(theta)
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3))
    const pMat = new THREE.PointsMaterial({
        color: 0x00e5ff,
        size: 0.04,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
    })
    const particles = new THREE.Points(pGeo, pMat)
    scene.add(particles)

    // ---- 赤道光环 ----
    const eqPts: THREE.Vector3[] = []
    for (let i = 0; i <= 128; i++) {
        const a = (i / 128) * Math.PI * 2
        eqPts.push(new THREE.Vector3(Math.cos(a) * R * 1.02, 0, Math.sin(a) * R * 1.02))
    }
    const eqGeo = new THREE.BufferGeometry().setFromPoints(eqPts)
    const eqMat = new THREE.LineBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.15 })
    group.add(new THREE.Line(eqGeo, eqMat))

    function onResize() {
        if (!renderer || !mount.value || !camera) return
        const w2 = mount.value.clientWidth
        const h2 = mount.value.clientHeight
        renderer.setSize(w2, h2)
        camera.aspect = w2 / h2
        camera.updateProjectionMatrix()
    }

    function onMouseMove(e: MouseEvent) {
        const rect = mount.value!.getBoundingClientRect()
        mouse.tx = ((e.clientX - rect.left) / rect.width) * 2 - 1
        mouse.ty = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
    }

    function animate() {
        raf = requestAnimationFrame(animate)
        const t = performance.now() * 0.001

        mouse.x += (mouse.tx - mouse.x) * 0.04
        mouse.y += (mouse.ty - mouse.y) * 0.04

        group.rotation.y = t * 0.08 + mouse.x * 0.4
        group.rotation.x = mouse.y * 0.25 + 0.15

        // 脉冲环动画
        dotGroup.children.forEach(child => {
            if ((child as any)._isRing) {
                const s = 1 + Math.sin(t * 2.5) * 0.3
                child.scale.setScalar(s)
                ;(child as any).material.opacity = 0.4 * (1 - Math.sin(t * 2.5) * 0.5)
            }
        })

        // 弧线呼吸
        arcGroup.children.forEach((child, i) => {
            ;(child as any).material.opacity = 0.2 + Math.sin(t * 1.2 + i * 0.5) * 0.15
        })

        // 飞行光点
        flyDots.forEach(fd => {
            fd.t += fd.speed
            if (fd.t > 1) fd.t = 0
            const curve = new THREE.QuadraticBezierCurve3(fd.from, fd.mid, fd.to)
            const pt = curve.getPoint(fd.t)
            fd.mesh.position.copy(pt)
        })

        particles.rotation.y = t * 0.02
        particles.rotation.x = t * 0.01

        renderer!.render(scene, camera)
    }

    window.addEventListener('resize', onResize)
    el.addEventListener('mousemove', onMouseMove)
    animate()

    // cleanup
    ;(group as any).__cleanup = () => {
        window.removeEventListener('resize', onResize)
        el.removeEventListener('mousemove', onMouseMove)
    }
    ;(group as any).__animate = animate
}

onMounted(init)
onBeforeUnmount(() => {
    cancelAnimationFrame(raf)
    mount.value?.querySelector('canvas')?.remove()
    renderer?.dispose()
})
</script>

<template>
    <div ref="mount" class="globe-3d" aria-hidden="true"></div>
</template>

<style scoped lang="scss">
.globe-3d {
    width: 100%;
    height: 100%;
    position: absolute;
    inset: 0;
    cursor: grab;
    &:active {
        cursor: grabbing;
    }
}
</style>
