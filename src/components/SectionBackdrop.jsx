const glows = {
    top: 'bg-[radial-gradient(ellipse_at_50%_-10%,rgba(77,185,255,0.1),transparent_50%)]',
    left: 'bg-[radial-gradient(circle_at_10%_20%,rgba(77,185,255,0.09),transparent_48%)]',
    right: 'bg-[radial-gradient(circle_at_90%_25%,rgba(77,185,255,0.09),transparent_48%)]',
    center: 'bg-[radial-gradient(circle_at_50%_40%,rgba(77,185,255,0.08),transparent_50%)]',
    none: '',
}

/**
 * Layered section background: tonal gradient, diagonal hairline texture,
 * soft blue glow, and optional grid / ghost wordmark / crosshair markers.
 * Parent section must be `relative overflow-hidden`.
 */
export default function SectionBackdrop({
    glow = 'top',
    grid = false,
    ghost = '',
    crosshairs = true,
    sheen = true,
}) {
    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* tonal wash — lit at the top, sinking into the abyss at the bottom */}
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,28,46,0.5),transparent_30%,transparent_70%,rgba(4,7,13,0.65))]" />

            {/* carbon-weave hairlines */}
            <div className="bg-diag-fin absolute inset-0" />

            {glow !== 'none' && <div className={`absolute inset-0 ${glows[glow]}`} />}

            {sheen && <div className="bg-sheen-fin absolute inset-0" />}

            {grid && <div className="bg-grid-fin absolute inset-0 opacity-50" />}

            {ghost && (
                <div className="font-display absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[15vw] font-black uppercase italic leading-none text-white/[0.02]">
                    {ghost}
                </div>
            )}

            {crosshairs && (
                <>
                    <span className="absolute left-[5%] top-14 font-light text-fin-400/25">+</span>
                    <span className="absolute bottom-16 right-[7%] font-light text-fin-400/25">+</span>
                </>
            )}
        </div>
    )
}
