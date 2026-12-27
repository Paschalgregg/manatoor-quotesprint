import { cn } from '@/lib/utils'

const bookingUrl = 'https://calendly.com/paschalgregorysaibu/30min'

export function BookCall({ className, ...props }: React.ComponentProps<'a'>) {
  return (
    <a href={bookingUrl} className={cn('cta', className)} {...props}>
      Book a free call
      <svg className="cta-arrow" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 12h15M13 6l6 6-6 6" />
      </svg>
    </a>
  )
}
