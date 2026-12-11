type SiteMarkProps = Readonly<{
  className?: string
}>

// The site's mark: the favicon's rounded square with two slashes, drawn in the theme's
// colors (square in the phosphor color, slashes in the background color). Decorative.
export function SiteMark({ className }: SiteMarkProps) {
  return (
    <svg className={`site-mark ${className ?? ''}`} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <rect className="site-mark-tile" width="32" height="32" rx="4" />
      <g className="site-mark-slashes" strokeWidth="3.5" strokeLinecap="butt">
        <line x1="8.5" y1="24" x2="14.5" y2="8" />
        <line x1="17.5" y1="24" x2="23.5" y2="8" />
      </g>
    </svg>
  )
}
