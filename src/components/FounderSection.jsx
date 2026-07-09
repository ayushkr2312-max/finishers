import Reveal from './Reveal'
import SectionBackdrop from './SectionBackdrop'

export default function FounderSection() {
    return (
        <section id="founder" className="relative overflow-hidden border-t border-white/5 bg-navy-950 py-20 md:py-28">
            <SectionBackdrop glow="right" />

            <div className="relative mx-auto max-w-[1280px] px-6 md:px-8">
                <Reveal>
                    <div className="mb-5 inline-flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.3em] text-fin-400">
                        <span className="inline-block h-px w-8 bg-fin-400" />
                        Our Foundation
                    </div>

                    <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <h2 className="font-display text-5xl font-black uppercase italic leading-[0.9] text-white md:text-7xl">
                            About Our <br /> Org
                        </h2>

                        <p className="max-w-xl text-sm leading-7 text-steel-400 md:text-base md:leading-8">
                            Finishers is a community-first esports organisation built on friendship,
                            competition, and the shared drive to create something lasting in gaming.
                        </p>
                    </div>
                </Reveal>

                <div className="grid gap-5 lg:grid-cols-2">
                    <Reveal className="h-full">
                        <div className="relative h-full border border-white/8 bg-navy-900 p-8 md:p-10">
                            <div className="mb-5 flex items-center gap-4">
                                <span className="inline-flex border border-fin-400/30 bg-fin-400/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.22em] text-fin-300">
                                    Jul 2025
                                </span>
                                <span className="text-xs font-black uppercase tracking-[0.24em] text-steel-500">
                                    Where It Started
                                </span>
                            </div>

                            <div className="space-y-5 text-base leading-8 text-steel-300 md:leading-9">
                                <p>
                                    Finishers Community began as a small group of friends in July 2025,
                                    when Oat, JPG, and Chelsea came together to play on a hardcore
                                    Minecraft server. What started as a casual gaming session quickly
                                    grew into something more meaningful.
                                </p>

                                <p>
                                    Each of us brought our own gaming passions into the mix — whether it
                                    was grinding Valorant, competing in League of Legends, or exploring
                                    new challenges together. The name “Finishers” itself goes back even
                                    further, originating as a high school clan name in 2020 that we
                                    carried with us into every team-based game we played.
                                </p>
                            </div>
                        </div>
                    </Reveal>

                    <Reveal delay={0.12} className="h-full">
                        <div className="hud-corners relative h-full border border-fin-400/20 bg-[linear-gradient(180deg,rgba(77,185,255,0.06),transparent_55%)] p-8 md:p-10">
                            <div className="mb-5 flex items-center gap-4">
                                <span className="inline-flex border border-fin-400/30 bg-fin-400/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.22em] text-fin-300">
                                    Nov 2025
                                </span>
                                <span className="text-xs font-black uppercase tracking-[0.24em] text-steel-500">
                                    What We Became
                                </span>
                            </div>

                            <div className="space-y-5 text-base leading-8 text-steel-300 md:leading-9">
                                <p>
                                    It wasn’t until November 2025 that Finishers truly began to take
                                    shape. What started as a simple Discord server evolved into a more
                                    serious and dedicated community. For us, Finishers is more than
                                    just a group — it’s a shared passion and a childhood dream we’re
                                    building together. Today, we continue to grow, bringing in new
                                    members who share our love for gaming, teamwork, and creating
                                    lasting memories.
                                </p>

                                <p>
                                    Our platforms exist to showcase our talent, our moments, and the
                                    qualities that make us unique as an organisation. Through community
                                    and camaraderie, we’re building something lasting: an Esports brand
                                    designed not just to compete, but to thrive.
                                </p>

                                <p>
                                    We believe victory is a team effort. When you surround yourself
                                    with positivity, ambition, and a drive to improve, you can become
                                    anything you set your mind to. At Finishers, we push to be the best
                                    version of ourselves, together.
                                </p>

                                <p className="pt-2 font-semibold text-fin-300">
                                    Born from the grind. Driven by data. Built for the win.
                                    Join the legacy.
                                </p>
                            </div>
                        </div>
                    </Reveal>
                </div>

                <Reveal delay={0.1}>
                    <div className="mt-10 flex flex-wrap justify-center gap-4">
                        <div className="min-w-[180px] border border-white/10 bg-white/[0.03] px-5 py-3 text-center text-xs font-black uppercase tracking-[0.18em] text-steel-300">
                            Founded from Friendship
                        </div>

                        <div className="min-w-[180px] border border-white/10 bg-white/[0.03] px-5 py-3 text-center text-xs font-black uppercase tracking-[0.18em] text-steel-300">
                            Community First
                        </div>

                        <div className="min-w-[220px] border border-fin-400/30 bg-fin-400/10 px-5 py-3 text-center text-xs font-black uppercase tracking-[0.18em] text-fin-300">
                            Est. 2025 // Growing Since Day One
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    )
}
