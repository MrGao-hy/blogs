import type { Directive } from 'vue'

const observer =
    typeof window !== 'undefined' && 'IntersectionObserver' in window
        ? new IntersectionObserver(
              entries => {
                  entries.forEach(entry => {
                      if (entry.isIntersecting) {
                          entry.target.classList.add('is-visible')
                          observer?.unobserve(entry.target)
                      }
                  })
              },
              { threshold: 0.12 }
          )
        : null

function inViewport(el: HTMLElement): boolean {
    const rect = el.getBoundingClientRect()
    // 元素已进入（或超出底部但顶部仍在视口内）即视为可见
    return rect.top < (window.innerHeight || document.documentElement.clientHeight)
}

export const vReveal: Directive<HTMLElement> = {
    mounted(el) {
        el.classList.add('reveal')
        // 1. 若观察器不可用，直接显示
        if (!observer) {
            el.classList.add('is-visible')
            return
        }
        // 2. 挂载时元素已在视口内（首屏 / 路由切换后的顶部内容），
        //    用 rAF 在下一帧主动标记可见，避免依赖 observer 异步回调的时序竞态。
        requestAnimationFrame(() => {
            if (inViewport(el)) {
                el.classList.add('is-visible')
                return
            }
            observer.observe(el)
        })
    },
    unmounted(el) {
        observer?.unobserve(el)
    },
}
