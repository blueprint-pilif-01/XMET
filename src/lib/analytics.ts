declare global {
  interface Window {
    clarity?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}

const loadScript = (src: string, attributes: Record<string, string> = {}) => {
  if (document.querySelector(`script[src="${src}"]`)) return

  const script = document.createElement('script')
  script.async = true
  script.src = src

  Object.entries(attributes).forEach(([key, value]) => {
    script.setAttribute(key, value)
  })

  document.head.appendChild(script)
}

type ClarityFunction = ((...args: unknown[]) => void) & { q?: unknown[][] }

const initClarity = (clarityId: string) => {
  if (window.clarity) return

  const clarityFn: ClarityFunction = (...args: unknown[]) => {
    ;(clarityFn.q = clarityFn.q || []).push(args)
  }

  window.clarity = clarityFn

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.clarity.ms/tag/${clarityId}`

  const firstScript = document.getElementsByTagName('script')[0]
  firstScript?.parentNode?.insertBefore(script, firstScript)
}

const initGoogleAnalytics = (gaId: string) => {
  if (window.dataLayer) return

  loadScript(`https://www.googletagmanager.com/gtag/js?id=${gaId}`)

  window.dataLayer = window.dataLayer || []

  function gtag(...args: unknown[]) {
    window.dataLayer?.push(args)
  }

  gtag('js', new Date())
  gtag('config', gaId)
}

export const initAnalytics = () => {
  if (typeof window === 'undefined') return

  const clarityId = import.meta.env.VITE_CLARITY_ID
  if (clarityId) {
    initClarity(clarityId)
  }

  const gaId = import.meta.env.VITE_GA_ID
  if (gaId) {
    initGoogleAnalytics(gaId)
  }
}
