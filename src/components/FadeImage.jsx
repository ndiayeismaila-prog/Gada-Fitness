import { useState } from 'react'

export default function FadeImage({ src, alt = '', className = '', style = {}, ...props }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onLoad={() => setLoaded(true)}
      className={`transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
      style={style}
      {...props}
    />
  )
}
