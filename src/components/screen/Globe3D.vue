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
    [116.4, 39.9, '北京'],
    [121.5, 31.2, '上海'],
    [113.3, 23.1, '广州'],
    [114.1, 22.3, '深圳'],
    [104.1, 30.6, '成都'],
    [120.2, 30.3, '杭州'],
    [108.9, 34.3, '西安'],
    [139.7, 35.7, '东京'],
    [37.6, 55.75, '莫斯科'],
    [-0.1, 51.5, '伦敦'],
    [-74.0, 40.7, '纽约'],
    [-118.2, 34.1, '洛杉矶'],
    [2.35, 48.86, '巴黎'],
    [151.2, -33.9, '悉尼'],
    [100.5, 13.75, '曼谷'],
    [103.85, 1.35, '新加坡'],
]

// 弧线连接 [起点索引, 终点索引]
const arcs: [number, number][] = [
    [0, 7], [1, 7], [0, 10], [1, 9], [2, 14], [5, 13],
    [0, 8], [1, 11], [3, 14], [4, 15], [9, 10], [11, 8],
]

function latLngToVec3(lat: number, lng: number, r: number): THREE.Vector3 {
    const phi = (90 - lat) * (Math.PI / 180)
    const theta = (lng + 180) * (Math.PI / 180)
    return new THREE.Vector3(
        -r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta),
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
            pts.push(new THREE.Vector3(
                -R * Math.sin(phi) * Math.cos(theta),
                R * Math.cos(phi),
                R * Math.sin(phi) * Math.sin(theta),
            ))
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
            pts.push(new THREE.Vector3(
                -R * Math.sin(phi) * Math.cos(theta),
                R * Math.cos(phi),
                R * Math.sin(phi) * Math.sin(theta),
            ))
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
    const flyDots: { mesh: THREE.Mesh; from: THREE.Vector3; mid: THREE.Vector3; to: THREE.Vector3; t: number; speed: number }[] = []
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
