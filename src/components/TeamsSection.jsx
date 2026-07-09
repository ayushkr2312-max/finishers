import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import SectionBackdrop from './SectionBackdrop'
import { teams } from '../data/teams'
import { usePageTransition } from '../App'

export default function TeamsSection() {
    const { transitionTo } = usePageTransition()

    function handleClick(e, path) {
        e.preventDefault()
        transitionTo(path)
    }

    return (
        <section id="teams" className="relative overflow-hidden border-t border-white/5 bg-abyss py-20 md:py-28">
            <SectionBackdrop glow="top" grid ghost="Rosters" />

            <div className="relative mx-auto max-w-[1280px] px-6 md:px-8">
                <Reveal>
                    <div className="mb-5 inline-flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.3em] text-fin-400">
                        <span className="inline-block h-px w-8 bg-fin-400" />
                        Our Teams
                    </div>

                    <div className="mb-14 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                        <h2 className="font-display text-5xl font-black uppercase italic leading-[0.9] text-white md:text-7xl">
                            The Rosters
                        </h2>
                        <div className="font-display text-3xl font-black uppercase italic text-white/10 md:text-5xl">
                            2026 Season
                        </div>
                    </div>
                </Reveal>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {teams.map((team, i) => (
                        <Reveal key={team.slug} delay={i * 0.08} className="h-full">
                            <Link
                                to={team.path}
                                onClick={(e) => handleClick(e, team.path)}
                                className="group relative flex h-full min-h-[210px] flex-col justify-between overflow-hidden border border-white/8 bg-navy-950 p-7 transition-all duration-300 ease-out hover:-translate-y-2 hover:border-fin-400/60 hover:shadow-[0_18px_46px_rgba(0,0,0,0.5),0_0_34px_rgba(77,185,255,0.2)] md:p-8"
                            >
                                {/* hover wash */}
                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-fin-500/15 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

                                {/* shine sweep */}
                                <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-[150%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/[0.07] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[320%]" />

                                {/* ghost index */}
                                <div className="font-display pointer-events-none absolute -right-2 -top-6 text-[8rem] font-black italic leading-none text-white/[0.04] transition-all duration-500 group-hover:scale-110 group-hover:text-fin-400/[0.12]">
                                    {String(i + 1).padStart(2, '0')}
                                </div>

                                <div className="relative">
                                    <div className="inline-flex items-center gap-2 border border-fin-400/25 bg-fin-400/10 px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.24em] text-fin-300 transition duration-300 group-hover:border-fin-400/50 group-hover:bg-fin-400/20">
                                        {team.tag} <span className="text-steel-500">//</span> {team.division}
                                    </div>

                                    <h3 className="font-display mt-5 text-4xl font-black uppercase italic leading-none text-white transition-transform duration-300 group-hover:translate-x-1 md:text-5xl">
                                        {team.name}
                                    </h3>
                                </div>

                                <div className="relative mt-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.26em] text-fin-400">
                                    <span className="transition duration-300 group-hover:text-fin-300">View Roster</span>
                                    <span className="transition-transform duration-300 group-hover:translate-x-2">→</span>
                                </div>

                                {/* bottom accent line */}
                                <div className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-fin-400 to-fin-300 transition-all duration-500 ease-out group-hover:w-full" />
                            </Link>
                        </Reveal>
                    ))}

                    {/* recruitment card fills the 6th slot */}
                    <Reveal delay={teams.length * 0.08} className="h-full">
                        <Link
                            to="/#contact"
                            className="hud-corners group relative flex h-full min-h-[210px] flex-col justify-between overflow-hidden border border-fin-400/25 bg-fin-400/[0.05] p-7 transition-all duration-300 ease-out hover:-translate-y-2 hover:bg-fin-400/[0.1] hover:shadow-[0_18px_46px_rgba(0,0,0,0.5),0_0_34px_rgba(77,185,255,0.22)] md:p-8"
                        >
                            {/* shine sweep */}
                            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-[150%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/[0.07] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[320%]" />

                            <div className="relative">
                                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-fin-400">
                                    Club DNA
                                </div>
                                <h3 className="font-display mt-5 text-4xl font-black uppercase italic leading-none text-white transition-transform duration-300 group-hover:translate-x-1 md:text-5xl">
                                    Wanna Join FIN?
                                </h3>
                            </div>

                            <div className="relative mt-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.26em] text-fin-300">
                                Go to Contact Form
                                <span className="transition-transform duration-300 group-hover:translate-x-2">→</span>
                            </div>

                            <div className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-fin-400 to-fin-300 transition-all duration-500 ease-out group-hover:w-full" />
                        </Link>
                    </Reveal>
                </div>
            </div>
        </section>
    )
}
