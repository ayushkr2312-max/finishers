import { Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { FaDiscord, FaInstagram, FaYoutube, FaTiktok, FaXTwitter } from 'react-icons/fa6'
import logo from '../assets/finishers-logo.png'
import { usePageTransition } from '../App'
import { teams } from '../data/teams'

const socials = [
    { name: 'Instagram', href: 'https://www.instagram.com/finishersesportsoce/', icon: FaInstagram },
    { name: 'YouTube', href: 'https://www.youtube.com/@FinishersSports', icon: FaYoutube },
    { name: 'X', href: 'https://x.com/finishersesport', icon: FaXTwitter },
    { name: 'TikTok', href: 'https://www.tiktok.com/@finishersesport?_r=1&_t=ZS-94Gk8IcbpLw', icon: FaTiktok },
    { name: 'Discord', href: 'https://discord.gg/FJbus7KuE', icon: FaDiscord },
]

const mobileMenuVariants = {
    hidden: { height: 0, opacity: 0 },
    show: {
        height: 'auto',
        opacity: 1,
        transition: { duration: 0.28, ease: 'easeInOut', staggerChildren: 0.045, delayChildren: 0.08 },
    },
    exit: { height: 0, opacity: 0, transition: { duration: 0.22, ease: 'easeInOut' } },
}

const mobileItemVariants = {
    hidden: { opacity: 0, x: -14 },
    show: { opacity: 1, x: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } },
}

export default function NavBar() {
    const location = useLocation()
    const { transitionTo } = usePageTransition()

    const isHome = location.pathname === '/'
    const isStore = location.pathname === '/store'
    const isCreators = location.pathname === '/content-creators'
    const isTeamPage = location.pathname.startsWith('/teams')

    const [teamMenuOpen, setTeamMenuOpen] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [mobileTeamsOpen, setMobileTeamsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    // page scroll progress shown as a thin bar under the nav
    const { scrollYProgress } = useScroll()
    const progress = useSpring(scrollYProgress, { stiffness: 130, damping: 28, restDelta: 0.001 })

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    function handleTransition(e, path) {
        const isHomeSection = path.startsWith('/#') && location.pathname === '/'

        setTeamMenuOpen(false)
        setMobileOpen(false)
        setMobileTeamsOpen(false)

        if (isHomeSection) return

        e.preventDefault()

        const current = `${location.pathname}${location.hash}`
        if (current === path) return

        transitionTo(path)
    }

    const sectionLink = (sectionId) => `/#${sectionId}`

    const desktopLink = (active) =>
        `group relative py-1 transition hover:text-fin-300 ${active ? 'text-fin-400' : ''}`

    const underline = (active) =>
        `absolute -bottom-0.5 left-0 h-[2px] bg-fin-400 transition-all duration-300 group-hover:w-full ${
            active ? 'w-full' : 'w-0'
        }`

    const mobileLinkClass =
        'block border-b border-white/5 px-6 py-4 text-[12px] font-black uppercase tracking-[0.22em] text-steel-300 transition hover:bg-fin-400/10 hover:text-fin-300'

    const mobileSubLinkClass =
        'block border-b border-white/5 bg-abyss/70 px-9 py-3.5 text-[11px] font-black uppercase tracking-[0.2em] text-steel-400 transition hover:bg-fin-400/10 hover:text-fin-300'

    return (
        <header
            className={`sticky top-0 z-50 text-white backdrop-blur-xl transition-all duration-300 ${
                scrolled
                    ? 'bg-abyss/90 shadow-[0_10px_40px_rgba(0,0,0,0.5)]'
                    : 'bg-abyss/60'
            }`}
        >
            <div
                className={`relative mx-auto flex max-w-[1600px] items-center justify-between px-5 transition-all duration-300 md:px-8 xl:px-12 ${
                    scrolled ? 'h-14 md:h-16' : 'h-16 md:h-[78px]'
                }`}
            >
                {/* left — brand */}
                <Link
                    to="/"
                    onClick={(e) => handleTransition(e, '/')}
                    className="group flex items-center gap-3"
                    aria-label="Finishers home"
                >
                    <img
                        src={logo}
                        alt="Finishers logo"
                        className="intro-logo h-8 w-auto transition duration-300 group-hover:drop-shadow-[0_0_14px_rgba(77,185,255,0.55)] md:h-9"
                    />
                    <span className="font-display hidden text-lg font-black uppercase italic tracking-wide text-white transition duration-300 group-hover:text-fin-200 lg:block">
                        Finishers
                    </span>
                </Link>

                {/* center — primary nav */}
                <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-5 text-[10px] font-black uppercase tracking-[0.2em] text-steel-300 md:flex xl:gap-8 xl:text-xs">
                    <Link
                        to="/"
                        onClick={(e) => handleTransition(e, '/')}
                        className={desktopLink(isHome && !location.hash)}
                    >
                        Home
                        <span className={underline(isHome && !location.hash)} />
                    </Link>

                    <Link
                        to={sectionLink('founder')}
                        onClick={(e) => handleTransition(e, sectionLink('founder'))}
                        className={desktopLink(false)}
                    >
                        About
                        <span className={underline(false)} />
                    </Link>

                    <div
                        className="relative"
                        onMouseEnter={() => setTeamMenuOpen(true)}
                        onMouseLeave={() => setTeamMenuOpen(false)}
                    >
                        <Link
                            to={sectionLink('teams')}
                            onClick={(e) => handleTransition(e, sectionLink('teams'))}
                            className={`${desktopLink(isTeamPage)} flex items-center gap-1.5`}
                            aria-haspopup="true"
                            aria-expanded={teamMenuOpen}
                        >
                            Teams
                            <span
                                className={`text-[8px] text-fin-400 transition-transform duration-300 ${
                                    teamMenuOpen ? 'rotate-180' : ''
                                }`}
                            >
                                ▼
                            </span>
                            <span className={underline(isTeamPage)} />
                        </Link>

                        <AnimatePresence>
                            {teamMenuOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                                    className="absolute left-1/2 top-full -translate-x-1/2 pt-5"
                                >
                                    <div className="w-[280px] border border-fin-400/20 bg-abyss/95 shadow-[0_24px_60px_rgba(0,0,0,0.6),0_0_30px_rgba(77,185,255,0.1)] backdrop-blur-xl">
                                        <div className="border-b border-white/5 px-5 py-3 text-[9px] font-black uppercase tracking-[0.3em] text-steel-500">
                                            Our Rosters <span className="text-fin-400">//</span> 2026
                                        </div>

                                        <div className="p-2">
                                            {teams.map((team) => (
                                                <Link
                                                    key={team.slug}
                                                    to={team.path}
                                                    onClick={(e) => handleTransition(e, team.path)}
                                                    className={`group/item flex items-center justify-between px-4 py-3 text-[11px] font-black uppercase tracking-[0.18em] transition hover:bg-fin-400/10 hover:text-fin-300 ${
                                                        location.pathname === team.path
                                                            ? 'text-fin-400'
                                                            : 'text-steel-300'
                                                    }`}
                                                >
                                                    <span className="flex items-center gap-2.5">
                                                        <span className="h-1 w-1 rounded-full bg-fin-400/0 transition group-hover/item:bg-fin-400" />
                                                        {team.name}
                                                    </span>
                                                    <span className="text-[9px] text-steel-500">
                                                        {team.tag}
                                                    </span>
                                                </Link>
                                            ))}
                                        </div>

                                        <Link
                                            to={sectionLink('teams')}
                                            onClick={(e) => handleTransition(e, sectionLink('teams'))}
                                            className="flex items-center justify-between border-t border-white/5 px-5 py-3 text-[10px] font-black uppercase tracking-[0.24em] text-fin-400 transition hover:bg-fin-400/10 hover:text-fin-300"
                                        >
                                            View All Teams <span>→</span>
                                        </Link>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    <Link
                        to={sectionLink('partners')}
                        onClick={(e) => handleTransition(e, sectionLink('partners'))}
                        className={desktopLink(false)}
                    >
                        Partners
                        <span className={underline(false)} />
                    </Link>

                    <Link
                        to="/content-creators"
                        onClick={(e) => handleTransition(e, '/content-creators')}
                        className={desktopLink(isCreators)}
                    >
                        Creators
                        <span className={underline(isCreators)} />
                    </Link>

                    <Link
                        to="/store"
                        onClick={(e) => handleTransition(e, '/store')}
                        className={desktopLink(isStore)}
                    >
                        Store
                        <span className={underline(isStore)} />
                    </Link>

                    <Link
                        to={sectionLink('contact')}
                        onClick={(e) => handleTransition(e, sectionLink('contact'))}
                        className={desktopLink(false)}
                    >
                        Contact
                        <span className={underline(false)} />
                    </Link>
                </nav>

                {/* right — actions */}
                <div className="flex items-center gap-3">
                    <a
                        href="https://discord.gg/FJbus7KuE"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Finishers Discord"
                        title="Join our Discord"
                        className="hidden h-10 w-10 items-center justify-center border border-white/10 bg-white/[0.03] text-steel-300 transition duration-300 hover:border-fin-400/50 hover:text-fin-300 hover:shadow-[0_0_16px_rgba(77,185,255,0.25)] md:flex"
                    >
                        <FaDiscord className="text-base" />
                    </a>

                    <Link
                        to="/#contact"
                        onClick={(e) => handleTransition(e, '/#contact')}
                        className="group relative hidden items-center overflow-hidden bg-fin-400 px-5 py-2.5 text-[10px] font-black uppercase italic tracking-[0.18em] text-abyss transition duration-300 hover:bg-fin-300 hover:shadow-[0_0_20px_rgba(77,185,255,0.4)] md:inline-flex"
                    >
                        <span className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-[160%] skew-x-[-20deg] bg-white/25 transition-transform duration-500 group-hover:translate-x-[320%]" />
                        {isStore ? 'Contact Us' : 'Join Us'}
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={mobileOpen}
                        className="inline-flex min-h-11 items-center border border-fin-400/40 px-4 py-2 text-[11px] font-black uppercase tracking-[0.18em] text-fin-300 transition hover:bg-fin-400/10 md:hidden"
                    >
                        {mobileOpen ? 'Close' : 'Menu'}
                    </button>
                </div>
            </div>

            {/* hairline + scroll progress */}
            <div className="relative h-px w-full bg-gradient-to-r from-transparent via-fin-400/25 to-transparent">
                <motion.div
                    style={{ scaleX: progress, transformOrigin: '0% 50%' }}
                    className="absolute inset-x-0 -top-px h-[2px] bg-gradient-to-r from-fin-600 via-fin-400 to-fin-300 shadow-[0_0_10px_rgba(77,185,255,0.5)]"
                />
            </div>

            {/* mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        variants={mobileMenuVariants}
                        initial="hidden"
                        animate="show"
                        exit="exit"
                        className="overflow-hidden border-t border-fin-400/10 bg-abyss/95 backdrop-blur-xl md:hidden"
                    >
                        <motion.div variants={mobileItemVariants}>
                            <Link to="/" onClick={(e) => handleTransition(e, '/')} className={mobileLinkClass}>
                                Home
                            </Link>
                        </motion.div>

                        <motion.div variants={mobileItemVariants}>
                            <Link
                                to="/#founder"
                                onClick={(e) => handleTransition(e, '/#founder')}
                                className={mobileLinkClass}
                            >
                                About
                            </Link>
                        </motion.div>

                        <motion.div variants={mobileItemVariants}>
                            <button
                                type="button"
                                onClick={() => setMobileTeamsOpen(!mobileTeamsOpen)}
                                aria-expanded={mobileTeamsOpen}
                                className="flex w-full items-center justify-between border-b border-white/5 px-6 py-4 text-left text-[12px] font-black uppercase tracking-[0.22em] text-steel-300 transition hover:bg-fin-400/10 hover:text-fin-300"
                            >
                                <span>Teams</span>
                                <span className="text-fin-400">{mobileTeamsOpen ? '−' : '+'}</span>
                            </button>
                        </motion.div>

                        <AnimatePresence>
                            {mobileTeamsOpen && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2, ease: 'easeInOut' }}
                                    className="overflow-hidden"
                                >
                                    {teams.map((team) => (
                                        <Link
                                            key={team.slug}
                                            to={team.path}
                                            onClick={(e) => handleTransition(e, team.path)}
                                            className={mobileSubLinkClass}
                                        >
                                            {team.name}
                                        </Link>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <motion.div variants={mobileItemVariants}>
                            <Link
                                to="/content-creators"
                                onClick={(e) => handleTransition(e, '/content-creators')}
                                className={mobileLinkClass}
                            >
                                Creators
                            </Link>
                        </motion.div>

                        <motion.div variants={mobileItemVariants}>
                            <Link
                                to="/store"
                                onClick={(e) => handleTransition(e, '/store')}
                                className={mobileLinkClass}
                            >
                                Store
                            </Link>
                        </motion.div>

                        <motion.div variants={mobileItemVariants}>
                            <Link
                                to="/#partners"
                                onClick={(e) => handleTransition(e, '/#partners')}
                                className={mobileLinkClass}
                            >
                                Partners
                            </Link>
                        </motion.div>

                        <motion.div variants={mobileItemVariants}>
                            <Link
                                to="/#contact"
                                onClick={(e) => handleTransition(e, '/#contact')}
                                className={mobileLinkClass}
                            >
                                Contact
                            </Link>
                        </motion.div>

                        <motion.div
                            variants={mobileItemVariants}
                            className="flex items-center justify-between px-6 py-5"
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
                                        className="flex h-10 w-10 items-center justify-center border border-white/10 bg-white/[0.03] text-sm text-steel-300 transition hover:border-fin-400/50 hover:text-fin-300"
                                    >
                                        <Icon />
                                    </a>
                                ))}
                            </div>

                            <Link
                                to="/#contact"
                                onClick={(e) => handleTransition(e, '/#contact')}
                                className="inline-flex items-center bg-fin-400 px-5 py-2.5 text-[10px] font-black uppercase italic tracking-[0.18em] text-abyss"
                            >
                                Join Us
                            </Link>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}
