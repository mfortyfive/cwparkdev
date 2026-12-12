import { qrPath, qrSize } from '../qrCode'

// Quiet zone around the code, in modules. Scanners want some empty margin.
const QR_MARGIN = 3
// The site mark sits in a cleared square at the center. The code uses high error
// correction, so covering this much of it still scans.
const MARK_CLEAR = 9
const MARK_SIZE = 7

// A QR code to open the site on a phone, with the site mark in the middle.
// Only shown on desktop-sized screens.
export function MobileQr() {
  const box = qrSize + QR_MARGIN * 2
  const clearAt = (qrSize - MARK_CLEAR) / 2
  const markAt = (qrSize - MARK_SIZE) / 2
  return (
    <footer className="site-footer">
      <figure className="mobile-qr">
        <svg
          viewBox={`${-QR_MARGIN} ${-QR_MARGIN} ${box} ${box}`}
          width={box * 5}
          height={box * 5}
          shapeRendering="crispEdges"
          role="img"
          aria-label="QR code linking to cwpark.dev"
        >
          <rect className="mobile-qr-light" x={-QR_MARGIN} y={-QR_MARGIN} width={box} height={box} />
          <path className="mobile-qr-dark" d={qrPath} />
          <rect className="mobile-qr-light" x={clearAt} y={clearAt} width={MARK_CLEAR} height={MARK_CLEAR} />
          <svg x={markAt} y={markAt} width={MARK_SIZE} height={MARK_SIZE} viewBox="0 0 32 32" shapeRendering="geometricPrecision">
            <rect className="mobile-qr-dark" width="32" height="32" rx="4" />
            <g className="mobile-qr-slashes" strokeWidth="3.5" strokeLinecap="butt">
              <line x1="8.5" y1="24" x2="14.5" y2="8" />
              <line x1="17.5" y1="24" x2="23.5" y2="8" />
            </g>
          </svg>
        </svg>
        <figcaption>Scan to try it on your phone</figcaption>
      </figure>
    </footer>
  )
}
