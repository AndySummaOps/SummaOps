import { cn } from '@/lib/utils'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

/** Het SummaOps-beeldmerk (de "S"), los te gebruiken op kleine plekken. */
export function LogoIcon({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${basePath}/brand/summaops-icon.png`}
      alt=""
      aria-hidden="true"
      width={256}
      height={256}
      className={cn('size-8 shrink-0 object-contain', className)}
    />
  )
}

/** Beeldmerk + woordmerk naast elkaar, voor header en footer. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <LogoIcon />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${basePath}/brand/summaops-wordmark.png`}
        alt="SummaOps"
        width={589}
        height={96}
        className="h-5 w-auto"
      />
    </span>
  )
}
