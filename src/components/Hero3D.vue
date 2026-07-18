<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import * as THREE from 'three'

const mount = ref<HTMLDivElement | null>(null)
let renderer: THREE.WebGLRenderer | null = null
let scene: THREE.Scene
let camera: THREE.PerspectiveCamera
let raf = 0
let group: THREE.Group
const mouse = { x: 0, y: 0, tx: 0, ty: 0 }

function init() {
    const el = mount.value!
    const w = el.clientWidth
    const h = el.clientHeight

    scene = new THREE.Scene()
    camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 100)
    camera.position.set(0, 0, 13)

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(w, h)
    renderer.setClearColor(0x000000, 0)
    el.appendChild(renderer.domElement)

    group = new THREE.Group()
    scene.add(group)

    // ---- Wireframe icosahedron core ----
    const coreGeo = new THREE.IcosahedronGeometry(2.0, 1)
    const coreMat = new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        wireframe: true,
        transparent: true,
        opacity: 0.32,
    })
    const core = new THREE.Mesh(coreGeo, coreMat)
    group.add(core)

    // ---- Glowing inner sphere ----
    const innerGeo = new THREE.IcosahedronGeometry(1.2, 0)
    const innerMat = new THREE.MeshBasicMaterial({
        color: 0x18e0c5,
        wireframe: true,
        transparent: true,
        opacity: 0.18,
    })
    const inner = new THREE.Mesh(innerGeo, innerMat)
    group.add(inner)

    // ---- Orbiting nodes (particle ring) ----
    const nodeCount = 60
    const nodeGeo = new THREE.BufferGeometry()
    const positions = new Float32Array(nodeCount * 3)
    const colors = new Float32Array(nodeCount * 3)
    const palette = [
        new THREE.Color(0x00e5ff),
        new THREE.Color(0x18e0c5),
        
    ]
    const orbit: { r: number; a: number; sp: number; y: number }[] = []
    for (let i = 0; i < nodeCount; i++) {
        const r = 4.0 + Math.random() * 2.6
        const a = Math.random() * Math.PI * 2
        const y = (Math.random() - 0.5) * 4
        orbit.push({ r, a, sp: 0.1 + Math.random() * 0.35, y })
        positions[i * 3] = Math.cos(a) * r
        positions[i * 3 + 1] = y
        positions[i * 3 + 2] = Math.sin(a) * r
        const c = palette[i % palette.length]
        colors[i * 3] = c.r
        colors[i * 3 + 1] = c.g
        colors[i * 3 + 2] = c.b
    }
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    nodeGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const nodeMat = new THREE.PointsMaterial({
        size: 0.12,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
    })
    const nodes = new THREE.Points(nodeGeo, nodeMat)
    group.add(nodes)

    // expose for animation
    ;(group as any)._core = core
    ;(group as any)._inner = inner
    ;(group as any)._nodes = nodes
    ;(group as any)._orbit = orbit
    ;(group as any)._nodeGeo = nodeGeo

    window.addEventListener('resize', onResize)
    el.addEventListener('mousemove', onMouseMove)
    animate()
}

function onMouseMove(e: MouseEvent) {
    const el = mount.value!
    const rect = el.getBoundingClientRect()
    mouse.tx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    mouse.ty = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
}

function onResize() {
    if (!renderer || !mount.value || !camera) return
    const w = mount.value.clientWidth
    const h = mount.value.clientHeight
    renderer.setSize(w, h)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
}

function animate() {
    raf = requestAnimationFrame(animate)
    const t = performance.now() * 0.001

    // smooth mouse follow
    mouse.x += (mouse.tx - mouse.x) * 0.05
    mouse.y += (mouse.ty - mouse.y) * 0.05

    const core = (group as any)._core as THREE.Mesh
    const inner = (group as any)._inner as THREE.Mesh
    const nodes = (group as any)._nodes as THREE.Points
    const orbit = (group as any)._orbit as { r: number; a: number; sp: number; y: number }[]
    const nodeGeo = (group as any)._nodeGeo as THREE.BufferGeometry

    // group rotation follows mouse + idle drift
    group.rotation.y = mouse.x * 0.5 + t * 0.12
    group.rotation.x = mouse.y * 0.35

    core.rotation.x = t * 0.2
    core.rotation.y = t * 0.3
    inner.rotation.x = -t * 0.35
    inner.rotation.z = t * 0.25
    core.scale.setScalar(1 + Math.sin(t * 1.4) * 0.03)

    // update orbiting nodes
    const pos = nodeGeo.attributes.position.array as Float32Array
    for (let i = 0; i < orbit.length; i++) {
        const o = orbit[i]
        o.a += o.sp * 0.016
        pos[i * 3] = Math.cos(o.a) * o.r
        pos[i * 3 + 1] = o.y + Math.sin(t * 0.6 + i) * 0.2
        pos[i * 3 + 2] = Math.sin(o.a) * o.r
    }
    nodeGeo.attributes.position.needsUpdate = true
    nodes.rotation.y = t * 0.05

    renderer!.render(scene, camera)
}

onMounted(init)
onBeforeUnmount(() => {
    cancelAnimationFrame(raf)
    window.removeEventListener('resize', onResize)
    mount.value?.removeEventListener('mousemove', onMouseMove)
    renderer?.dispose()
    if (renderer?.domElement && mount.value?.contains(renderer.domElement)) {
        mount.value.removeChild(renderer.domElement)
    }
})
</script>

<template>
    <div ref="mount" class="hero3d" aria-hidden="true"></div>
</template>

<style scoped lang="scss">
.hero3d {
    position: absolute;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    opacity: 0.65;
    -webkit-mask-image: radial-gradient(circle at center, #000 35%, transparent 78%);
    mask-image: radial-gradient(circle at center, #000 35%, transparent 78%);
}
</style>
