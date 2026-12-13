export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()
  const ymId = Number(config.public.yandexMetrikaId)

  if (!ymId || Number.isNaN(ymId)) return

  const w = window as any

  // Yandex Metrika Init
  ;(function (m: any, e: Document, t: string, r: string, i: string) {
    m[i] =
      m[i] ||
      function (...args: any[]) {
        ;(m[i].a = m[i].a || []).push(args)
      }
    m[i].l = Date.now()
    for (let j = 0; j < e.scripts.length; j++) {
      if (e.scripts[j]?.src === r) {
        return
      }
    }
    const k = e.createElement(t) as HTMLScriptElement
    const a = e.getElementsByTagName(t)[0]
    k.async = true
    k.src = r
    a?.parentNode?.insertBefore(k, a)
  })(w, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym')

  if (typeof w.ym === 'function') {
    w.ym(ymId, 'init', {
      clickmap: true,
      trackLinks: true,
      accurateTrackBounce: true,
      webvisor: true
    })

    // Track SPA route changes
    nuxtApp.hook('page:finish', () => {
      try {
        w.ym(ymId, 'hit', window.location.href)
      } catch {
        // Ignore blocked tracker errors
      }
    })
  }
})
