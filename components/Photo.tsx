import Image from 'next/image'
import type { Tint } from '@/lib/content'
import { Camera } from './Icons'

/** A real photo when `src` is set; otherwise a branded placeholder naming the photo that belongs here (staging). */
export default function Photo({ src, alt, label, tint = 'cream', ratio = '4 / 3', priority, sizes, className = '' }: {
  src?: string; alt: string; label?: string; tint?: Tint; ratio?: string; priority?: boolean; sizes?: string; className?: string
}) {
  return (
    <div className={`photo photo-${tint} ${className}`} style={{ aspectRatio: ratio }}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes || '(max-width: 900px) 100vw, 50vw'} priority={priority} style={{ objectFit: 'cover' }} />
      ) : (
        <div className="photo-ph" role="img" aria-label={alt}>
          <Camera className="photo-ic" />
          {label && <span>{label}</span>}
        </div>
      )}
    </div>
  )
}
