import { useState } from 'react'

const fallbackSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#dcece4"/><stop offset="1" stop-color="#a9cabe"/></linearGradient></defs><rect width="1200" height="800" fill="url(#g)"/><circle cx="940" cy="170" r="85" fill="#f5f7e8" opacity=".8"/><path d="M0 570h1200v230H0z" fill="#789a8a" opacity=".45"/><path d="M170 530h860v180H170z" rx="26" fill="#f8faf7"/><path d="M210 445h370v140H210z" fill="#fff"/><path d="M620 430h330v160H620z" fill="#c5ddd1"/><path d="M145 690h910" stroke="#55796d" stroke-width="18" stroke-linecap="round"/><text x="600" y="760" text-anchor="middle" fill="#173e3a" font-family="Arial,sans-serif" font-size="28" font-weight="700">StayHub · Stay imagery</text></svg>`
const fallbackImage = `data:image/svg+xml,${encodeURIComponent(fallbackSvg)}`

function StayImage({ photo, alt = '', className, width = 960, quality = 80, loading = 'lazy', ...props }) {
  const [failed, setFailed] = useState(false)
  const src = failed || !photo
    ? fallbackImage
    : `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=${quality}`

  return <img {...props} className={className} src={src} alt={alt} loading={loading} onError={() => setFailed(true)} />
}

export default StayImage
