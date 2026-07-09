import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import SectionBackdrop from './SectionBackdrop'
import finishersLogo from '../assets/finishers-logo.png'

const partners = [
    { tier: 'Main Partner', logo: null, alt: 'Main Partner' },
    { tier: 'Major Partner', logo: null },
    { tier: 'Official Partner', logo: null },
    { tier: 'Official Supplier', logo: null },
]

export default function SponsorsSection() {
    return (
        <section
            id="partners"
            className="relative overflow-hidden border-t border-white/5 bg-abyss py-24 md:py-28"
        >
            <SectionBackdrop glow="top" ghost="Partners" />

            <div className="relative mx-auto max-w-[1100px] px-6 md:px-8">
                <Reveal>
                    <div className="mb-10 flex justify-center">
                        <img
                            src={finishersLogo}
                            alt="Finishers logo"
                            loading="lazy"
                            className="intro-logo w-[90px] drop-shadow-[0_0_30px_rgba(77,185,255,0.3)] md:w-[150px]"
                        />
                    </div>

                    <div className="text-center">
                        <p className="mb-3 text-xs font-black uppercase tracking-[0.35em] text-fin-400/80">
                            Powered By
                        </p>
                        <h2 className="font-display text-6xl font-black uppercase italic tracking-tight text-white md:text-8xl">
                            Partners
                        </h2>
                        <p className="-mt-2 font-serif text-4xl italic text-fin-300/60 md:text-6xl">
                            Family
                        </p>
                    </div>
                </Reveal>

                <div className="mt-14 grid gap-5 md:grid-cols-2">
                    {partners.map((partner, i) => (
                        <Reveal key={partner.tier} delay={i * 0.08} className="h-full">
                            <div className="group h-full border border-white/8 bg-navy-950 p-6 transition duration-300 hover:-translate-y-1 hover:border-fin-400/40 hover:shadow-[0_0_30px_rgba(77,185,255,0.12)]">
                                <div className="mb-5 flex items-center justify-between gap-4">
                                    <h3 className="font-display text-xl font-black uppercase italic text-white md:text-2xl">
                                        {partner.tier}
                                    </h3>
                                    <div className="h-px flex-1 bg-gradient-to-r from-fin-400/40 to-transparent" />
                                </div>

                                <div className="flex min-h-[140px] items-center justify-center border border-dashed border-white/10 bg-abyss p-8 transition duration-300 group-hover:border-fin-400/30">
                                    {partner.logo ? (
                                        <img
                                            src={partner.logo}
                                            alt={partner.alt}
                                            loading="lazy"
                                            className="max-h-28 w-auto object-contain transition duration-300 group-hover:scale-105"
                                        />
                                    ) : (
                                        <span className="text-xs font-black uppercase tracking-[0.3em] text-steel-500">
                                            Coming Soon
                                        </span>
                                    )}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={0.15}>
                    <div className="mt-12 flex flex-col items-center gap-5 border border-fin-400/20 bg-fin-400/[0.05] px-6 py-8 text-center md:flex-row md:justify-between md:px-10 md:text-left">
                        <div>
                            <div className="font-display text-2xl font-black uppercase italic text-white md:text-3xl">
                                Want to back the next wave of OCE talent?
                            </div>
                            <p className="mt-2 text-sm leading-6 text-steel-300">
                                Partner with Finishers and put your brand in front of our growing community.
                            </p>
                        </div>

                        <Link
                            to="/#contact"
                            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 bg-fin-400 px-7 py-3 text-[11px] font-black uppercase italic tracking-[0.2em] text-abyss transition duration-300 hover:bg-fin-300 hover:shadow-[0_0_24px_rgba(77,185,255,0.4)]"
                        >
                            Become a Partner →
                        </Link>
                    </div>
                </Reveal>
            </div>
        </section>
    )
}
