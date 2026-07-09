import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import SectionBackdrop from './SectionBackdrop'
import heroVisual from '../assets/herovisual.png'

const pillars = [
    {
        index: '01',
        title: 'Competitive',
        copy: 'Showcasing our players, rosters, and match-day energy across five titles.',
    },
    {
        index: '02',
        title: 'Content',
        copy: 'Stories, moments, creators, and the identity of our community.',
    },
    {
        index: '03',
        title: 'Culture',
        copy: 'Built around ambition, loyalty, and a team-first legacy.',
    },
]

export default function IdentitySection() {
    return (
        <section id="club" className="relative overflow-hidden border-t border-white/5 bg-navy-950 py-20 md:py-28">
            <SectionBackdrop glow="left" />

            <div className="relative mx-auto max-w-[1280px] px-6 md:px-8">
                <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] xl:gap-20">
                    <div>
                        <Reveal>
                            <div className="mb-5 inline-flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.3em] text-fin-400">
                                <span className="inline-block h-px w-8 bg-fin-400" />
                                The Club
                            </div>

                            <h2 className="font-display max-w-[10ch] text-5xl font-black uppercase italic leading-[0.9] text-white md:text-7xl">
                                We Finish What We Started
                            </h2>
                        </Reveal>

                        <Reveal delay={0.1}>
                            <p className="mt-7 max-w-[560px] text-base leading-8 text-steel-300 md:text-lg md:leading-9">
                                Finishers Esports competes at the highest level of tactical play.
                                Born from the grind, driven by data, and built for the win —
                                an Oceania organisation giving talented players the stage to show
                                what they can do.
                            </p>
                        </Reveal>

                        <Reveal delay={0.18}>
                            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                                <Link
                                    to="/#founder"
                                    className="inline-flex min-h-12 items-center justify-center border border-fin-400/50 px-7 py-3 text-[11px] font-black uppercase italic tracking-[0.2em] text-fin-300 transition duration-300 hover:bg-fin-400 hover:text-abyss"
                                >
                                    Our Story
                                </Link>
                                <Link
                                    to="/content-creators"
                                    className="inline-flex min-h-12 items-center justify-center border border-white/10 bg-white/[0.03] px-7 py-3 text-[11px] font-black uppercase italic tracking-[0.2em] text-white transition duration-300 hover:border-fin-400/50 hover:text-fin-300"
                                >
                                    Meet the Creators
                                </Link>
                            </div>
                        </Reveal>
                    </div>

                    <Reveal delay={0.12} className="relative flex justify-center lg:justify-end">
                        <div className="hud-corners group relative w-full max-w-[500px]">
                            <div className="relative aspect-[0.78] overflow-hidden border border-white/10 bg-abyss">
                                <img
                                    src={heroVisual}
                                    alt="Finishers esports team visual"
                                    loading="lazy"
                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-abyss via-abyss/20 to-transparent" />

                                <div className="absolute right-5 top-5 text-[10px] font-black uppercase tracking-[0.3em] text-white/70">
                                    OCE // EST. 2026
                                </div>

                                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                                    <div className="text-[10px] font-black uppercase tracking-[0.3em] text-fin-400">
                                        The Organisation
                                    </div>
                                    <div className="font-display mt-2 text-4xl font-black uppercase italic leading-none text-white md:text-5xl">
                                        Finishers
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Reveal>
                </div>

                <div className="mt-16 grid gap-4 md:grid-cols-3">
                    {pillars.map((pillar, i) => (
                        <Reveal key={pillar.title} delay={i * 0.1}>
                            <div className="group relative h-full overflow-hidden border border-white/5 bg-white/[0.02] p-6 transition duration-300 hover:border-fin-400/30 hover:bg-fin-400/[0.05]">
                                <div className="font-display absolute -right-1 -top-3 text-6xl font-black italic text-white/[0.04] transition duration-300 group-hover:text-fin-400/10">
                                    {pillar.index}
                                </div>
                                <div className="text-[11px] font-black uppercase tracking-[0.3em] text-fin-400">
                                    {pillar.title}
                                </div>
                                <p className="mt-3 text-sm leading-7 text-steel-300">
                                    {pillar.copy}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
