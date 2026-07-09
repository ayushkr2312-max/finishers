import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    motion,
    useMotionValue,
    useSpring,
    useTransform,
    useReducedMotion,
} from 'framer-motion'
import { FaInstagram, FaYoutube, FaDiscord, FaTiktok, FaXTwitter } from 'react-icons/fa6'
import logo from '../assets/finishers-logo.png'
import bgVideo from '../assets/Timeline1.mp4'

const socials = [
    { name: 'Instagram', href: 'https://www.instagram.com/finishersesportsoce/', icon: FaInstagram },
    { name: 'YouTube', href: 'https://www.youtube.com/@FinishersSports', icon: FaYoutube },
    { name: 'X', href: 'https://x.com/finishersesport', icon: FaXTwitter },
    { name: 'TikTok', href: 'https://www.tiktok.com/@finishersesport?_r=1&_t=ZS-94Gk8IcbpLw', icon: FaTiktok },
    { name: 'Discord', href: 'https://discord.gg/FJbus7KuE', icon: FaDiscord },
]

const WORDMARK = 'FINISHERS'.split('')
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/#*'

/** One wordmark letter: decrypt-scramble entrance, reactive on hover. */
function WordmarkLetter({ letter, index, reducedMotion }) {
    const [display, setDisplay] = useState(reducedMotion ? letter : ' ')

    useEffect(() => {
        if (reducedMotion) return

        let frame = 0
        const startAfter = 6 + index * 2 // frames before this letter starts scrambling
        const settleAt = startAfter + 8 // frames until it locks in

        const id = setInterval(() => {
            frame++
            if (frame < startAfter) return
            if (frame >= settleAt) {
                setDisplay(letter)
                clearInterval(id)
                return
            }
            setDisplay(GLYPHS[Math.floor(Math.random() * GLYPHS.length)])
        }, 42)

        return () => clearInterval(id)
    }, [letter, index, reducedMotion])

    return (
        <span className="inline-block overflow-hidden">
            <motion.span
                initial={reducedMotion ? {} : { y: '115%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                    delay: 0.25 + index * 0.06,
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block bg-gradient-to-b from-white via-fin-200 to-fin-400/50 bg-clip-text pr-[0.06em] text-transparent drop-shadow-[0_0_30px_rgba(77,185,255,0.22)] transition-transform duration-300 ease-out hover:-translate-y-[0.08em] hover:scale-[1.03]"
            >
                {display}
            </motion.span>
        </span>
    )
}

export default function Hero() {
    const videoRef = useRef(null)
    const reducedMotion = useReducedMotion()

    // layered mouse parallax: video drifts one way, wordmark counters it
    const mx = useMotionValue(0.5)
    const my = useMotionValue(0.5)
    const videoX = useSpring(useTransform(mx, [0, 1], [18, -18]), { stiffness: 45, damping: 18 })
    const videoY = useSpring(useTransform(my, [0, 1], [12, -12]), { stiffness: 45, damping: 18 })
    const markX = useSpring(useTransform(mx, [0, 1], [-12, 12]), { stiffness: 40, damping: 20 })
    const markY = useSpring(useTransform(my, [0, 1], [-6, 6]), { stiffness: 40, damping: 20 })

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 0.85
        }
    }, [])

    function handleMouseMove(e) {
        if (reducedMotion) return
        const rect = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - rect.left) / rect.width)
        my.set((e.clientY - rect.top) / rect.height)
    }

    return (
        <section
            onMouseMove={handleMouseMove}
            className="relative flex min-h-[calc(100svh-64px)] w-full flex-col overflow-hidden md:min-h-[calc(100svh-74px)]"
        >
            {/* ==== cinematic backdrop ==== */}
            <motion.div
                style={reducedMotion ? {} : { x: videoX, y: videoY }}
                className="absolute -inset-8"
                aria-hidden="true"
            >
                <video
                    ref={videoRef}
                    className="h-full w-full scale-[1.06] object-cover"
                    src={bgVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                />
            </motion.div>

            <div className="absolute inset-0 bg-abyss/85" aria-hidden="true" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(77,185,255,0.13),transparent_58%)]" aria-hidden="true" />
            <div className="bg-grid-fin absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-abyss via-abyss/50 to-transparent" aria-hidden="true" />

            {/* ==== top HUD row ==== */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1, duration: 0.8 }}
                className="relative z-10 mx-auto flex w-full max-w-[1600px] items-center justify-between px-6 pt-6 text-[10px] font-black uppercase tracking-[0.3em] text-steel-500 md:px-10"
            >
                <span className="flex items-center gap-3">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-fin-400 shadow-[0_0_10px_rgba(77,185,255,0.9)]" />
                    OCE // EST. 2026
                </span>
                <span className="hidden sm:block">Esports Organization // Oceania</span>
            </motion.div>

            {/* ==== centerpiece ==== */}
            <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center gap-7 py-14 md:gap-8">
                {/* floating shark mark */}
                <motion.img
                    src={logo}
                    alt=""
                    aria-hidden="true"
                    initial={{ opacity: 0, y: -14 }}
                    animate={{
                        opacity: 1,
                        y: reducedMotion ? 0 : [0, -8, 0],
                    }}
                    transition={{
                        opacity: { delay: 0.15, duration: 0.8 },
                        y: reducedMotion
                            ? { delay: 0.15, duration: 0.8 }
                            : { delay: 0.9, duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className="intro-logo w-[72px] drop-shadow-[0_0_32px_rgba(77,185,255,0.4)] md:w-[104px]"
                />

                {/* the wordmark — decrypting into place */}
                <motion.div
                    style={reducedMotion ? {} : { x: markX, y: markY }}
                    className="w-full select-none px-4 md:px-8"
                >
                    <div className="font-display flex w-full justify-center text-[clamp(3rem,9vw,8rem)] font-black uppercase italic leading-[0.9] tracking-tight">
                        {WORDMARK.map((letter, i) => (
                            <WordmarkLetter
                                key={i}
                                letter={letter}
                                index={i}
                                reducedMotion={reducedMotion}
                            />
                        ))}
                    </div>
                </motion.div>

                {/* tagline rail */}
                <div className="flex w-full max-w-[860px] items-center gap-5 px-8">
                    <motion.span
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 1.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: 'right' }}
                        className="h-px flex-1 bg-gradient-to-l from-fin-400/70 to-transparent"
                        aria-hidden="true"
                    />
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.25, duration: 0.8 }}
                        className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.45em] text-steel-300 md:text-xs"
                    >
                        We finish what we started
                    </motion.p>
                    <motion.span
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 1.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: 'left' }}
                        className="h-px flex-1 bg-gradient-to-r from-fin-400/70 to-transparent"
                        aria-hidden="true"
                    />
                </div>

                {/* games */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-6 text-[10px] font-black uppercase tracking-[0.3em] text-white md:text-[11px]"
                >
                    <span>Marvel Rivals</span>
                    <span className="text-fin-400">//</span>
                    <span>Valorant</span>
                    <span className="text-fin-400">//</span>
                    <span>Counter Strike</span>
                </motion.div>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col gap-3 px-6 sm:flex-row"
                >
                    <Link
                        to="/#teams"
                        className="group inline-flex min-h-12 items-center justify-center gap-3 bg-fin-400 px-8 py-3.5 text-[11px] font-black uppercase italic tracking-[0.2em] text-abyss transition duration-300 hover:bg-fin-300 hover:shadow-[0_0_28px_rgba(77,185,255,0.4)]"
                    >
                        Explore Teams
                        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </Link>

                    <a
                        href="https://discord.gg/FJbus7KuE"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/15 bg-white/[0.03] px-8 py-3.5 text-[11px] font-black uppercase italic tracking-[0.2em] text-white backdrop-blur-sm transition duration-300 hover:border-fin-400/60 hover:bg-fin-400/10 hover:text-fin-300"
                    >
                        <FaDiscord className="text-base" />
                        Join the Community
                    </a>
                </motion.div>
            </div>

            {/* ==== bottom HUD row ==== */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.7, duration: 0.8 }}
                className="relative z-10 mx-auto flex w-full max-w-[1600px] items-center justify-between px-6 pb-6 md:px-10"
            >
                <div className="flex items-center gap-2.5">
                    {socials.map(({ name, href, icon: Icon }) => (
                        <a
                            key={name}
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={name}
                            title={name}
                            className="flex h-10 w-10 items-center justify-center border border-white/10 bg-white/[0.03] text-sm text-steel-300 backdrop-blur-sm transition duration-300 hover:border-fin-400/60 hover:text-fin-300 hover:shadow-[0_0_18px_rgba(77,185,255,0.25)]"
                        >
                            <Icon />
                        </a>
                    ))}
                </div>

                <div className="hidden items-center gap-3 text-[9px] font-black uppercase tracking-[0.4em] text-steel-500 md:flex" aria-hidden="true">
                    Scroll
                    <motion.span
                        className="block h-px w-10 bg-gradient-to-r from-fin-400 to-transparent"
                        animate={{ scaleX: [0.3, 1, 0.3], opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                        style={{ transformOrigin: 'left' }}
                    />
                </div>

                <span className="hidden text-[10px] font-black uppercase tracking-[0.3em] text-steel-500 sm:block">
                    Competitive // Content // Community
                </span>
            </motion.div>
        </section>
    )
}
