import { Helmet } from 'react-helmet-async'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import Reveal from './Reveal'
import SectionBackdrop from './SectionBackdrop'
import logo from '../assets/finishers-logo.png'
import { teams } from '../data/teams'
import { usePageTransition } from '../App'

const gridVariants = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.08, delayChildren: 0.1 },
    },
}

const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
}

function RosterCard({ player, index, imageFit, aspect }) {
    const hasIcon = Boolean(player.icon)

    return (
        <motion.article
            variants={cardVariants}
            className="group relative overflow-hidden border border-white/8 bg-navy-900 transition duration-300 hover:-translate-y-1.5 hover:border-fin-400/50 hover:shadow-[0_0_26px_rgba(77,185,255,0.18)]"
        >
            <div
                className={`relative overflow-hidden bg-abyss ${
                    aspect === 'square' ? 'aspect-square' : 'aspect-[0.85]'
                }`}
            >
                <img
                    src={player.icon || logo}
                    alt={`${player.name} — ${player.role}`}
                    loading="lazy"
                    className={`h-full w-full transition duration-500 group-hover:scale-[1.06] ${
                        hasIcon && imageFit === 'cover'
                            ? 'object-cover'
                            : 'object-contain p-6 opacity-80'
                    } ${!hasIcon ? 'intro-logo' : ''}`}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />

                <div className="font-display absolute right-3 top-2 text-xl font-black italic text-white/15 transition duration-300 group-hover:text-fin-400/40">
                    {String(index + 1).padStart(2, '0')}
                </div>
            </div>

            <div className="relative border-t border-white/5 p-4">
                <div className="absolute inset-x-0 top-0 h-px w-0 bg-fin-400 transition-all duration-500 group-hover:w-full" />

                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-fin-400">
                    {player.role}
                </div>
                <h2 className="font-display mt-1.5 text-2xl font-black uppercase italic leading-none text-white">
                    {player.name}
                </h2>
            </div>
        </motion.article>
    )
}

/**
 * Shared layout for all team roster pages.
 */
export default function TeamPage({
    title,
    seasonTag,
    description,
    metaTitle,
    metaDescription,
    canonical,
    roster,
    imageFit = 'cover',
    aspect = 'portrait',
    sectionLabel = 'The Roster',
}) {
    const location = useLocation()
    const { transitionTo } = usePageTransition()
    const otherTeams = teams.filter((team) => team.path !== location.pathname)

    function handleTeamClick(e, path) {
        e.preventDefault()
        transitionTo(path)
    }

    return (
        <main className="relative min-h-screen overflow-hidden border-t border-white/5 bg-abyss pb-20 pt-14 md:pt-16">
            <Helmet>
                <title>{metaTitle}</title>
                <meta name="description" content={metaDescription} />
                <link rel="canonical" href={canonical} />
            </Helmet>

            {/* backdrop */}
            <SectionBackdrop glow="top" grid />
            <div
                className="pointer-events-none absolute right-[-14rem] top-1/2 hidden h-[820px] w-[820px] -translate-y-1/2 opacity-[0.03] xl:block"
                style={{
                    backgroundImage: `url(${logo})`,
                    backgroundSize: 'contain',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    filter: 'grayscale(1) brightness(1.6)',
                }}
            />

            <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-8">
                {/* header */}
                <Reveal>
                    <div className="mb-5 flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.3em] text-fin-400">
                        <span className="inline-block h-px w-8 bg-fin-400" />
                        Finishers // {sectionLabel}
                    </div>

                    <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                        <h1 className="font-display text-5xl font-black uppercase italic leading-[0.9] text-white md:text-7xl">
                            {title}
                        </h1>

                        <div className="font-display text-3xl font-black uppercase italic text-white/10 md:text-5xl">
                            {seasonTag}
                        </div>
                    </div>

                    {description && (
                        <p className="mb-12 max-w-2xl text-sm leading-7 text-steel-400 md:text-base">
                            {description}
                        </p>
                    )}
                </Reveal>

                {/* roster grid */}
                <motion.div
                    variants={gridVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: '-60px' }}
                    className={`grid gap-5 sm:grid-cols-2 lg:grid-cols-3 ${
                        roster.length >= 5 ? 'xl:grid-cols-5' : 'xl:grid-cols-3'
                    } ${roster.length <= 3 ? 'mx-auto max-w-[900px]' : ''}`}
                >
                    {roster.map((player, i) => (
                        <RosterCard
                            key={player.name}
                            player={player}
                            index={i}
                            imageFit={imageFit}
                            aspect={aspect}
                        />
                    ))}
                </motion.div>

                {/* cross-team navigation */}
                <Reveal delay={0.1}>
                    <div className="mt-20 border-t border-white/5 pt-10">
                        <div className="mb-6 text-[11px] font-black uppercase tracking-[0.3em] text-steel-500">
                            More Finishers Teams
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            {otherTeams.map((team) => (
                                <Link
                                    key={team.slug}
                                    to={team.path}
                                    onClick={(e) => handleTeamClick(e, team.path)}
                                    className="group flex items-center justify-between border border-white/8 bg-navy-950 px-5 py-4 transition duration-300 hover:border-fin-400/50 hover:bg-fin-400/[0.06]"
                                >
                                    <div>
                                        <div className="text-[9px] font-black uppercase tracking-[0.24em] text-steel-500">
                                            {team.tag}
                                        </div>
                                        <div className="font-display mt-0.5 text-lg font-black uppercase italic leading-none text-white transition group-hover:text-fin-300">
                                            {team.name}
                                        </div>
                                    </div>
                                    <span className="text-fin-400 transition-transform duration-300 group-hover:translate-x-1.5">
                                        →
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </div>
        </main>
    )
}
