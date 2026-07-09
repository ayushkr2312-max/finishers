import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import SectionBackdrop from '../components/SectionBackdrop'
import yuzuImg from '../assets/contentcreatorphotos/Yuzu Sashimi.png'
import ZukiImg from '../assets/contentcreatorphotos/Zuki.webp'
import spikeyImg from '../assets/contentcreatorphotos/MrSpikey.png'

const creators = [
    {
        name: 'Yuzu Sashimi',
        image: yuzuImg,
        links: [
            { label: 'Twitch', href: 'https://www.twitch.tv/yuzusashimi' },
            { label: 'Linktree', href: 'https://linktr.ee/yuzusashimi' },
        ],
    },
    {
        name: 'Mr Spikey',
        image: spikeyImg,
        links: [
            { label: 'Twitch', href: 'https://www.twitch.tv/mrspikeyllm' },
            { label: 'YouTube', href: 'https://www.youtube.com/@mrspikeyllm' },
        ],
    },
    {
        name: 'Zuki',
        image: ZukiImg,
        links: [
            { label: 'Twitch', href: 'https://www.twitch.tv/lordzukigg' },
            { label: 'YouTube', href: 'https://www.youtube.com/channel/UCeFs3ehHiHxuD7teToJJwqg' },
        ],
    },
]

const gridVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function ContentCreatorsPage() {
    return (
        <main className="relative min-h-screen overflow-hidden border-t border-white/5 bg-abyss pb-20 pt-14 text-white md:pt-16">
            <Helmet>
                <title>Content Creators | Finishers Esports</title>
                <meta
                    name="description"
                    content="Meet the Finishers Esports content creators and connect with them through their social platforms."
                />
                <link rel="canonical" href="https://finishers.com.au/content-creators" />
            </Helmet>

            <SectionBackdrop glow="top" grid ghost="Creators" />

            <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-8">
                <Reveal>
                    <div className="mb-5 flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.3em] text-fin-400">
                        <span className="inline-block h-px w-8 bg-fin-400" />
                        Finishers Content Squad
                    </div>

                    <div className="mb-12 max-w-3xl">
                        <h1 className="font-display text-5xl font-black uppercase italic leading-[0.9] text-white md:text-7xl">
                            Content Creators
                        </h1>

                        <p className="mt-6 text-base leading-8 text-steel-400 md:text-lg">
                            Meet the creators representing us through streams, content,
                            community, and personality — check them out through their links below!
                        </p>
                    </div>
                </Reveal>

                <motion.div
                    variants={gridVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: '-60px' }}
                    className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {creators.map((creator) => (
                        <motion.article
                            key={creator.name}
                            variants={cardVariants}
                            className="group overflow-hidden border border-white/8 bg-navy-900 transition duration-300 hover:-translate-y-1.5 hover:border-fin-400/50 hover:shadow-[0_0_28px_rgba(77,185,255,0.16)]"
                        >
                            <div className="relative aspect-[0.85] overflow-hidden bg-abyss">
                                <img
                                    src={creator.image}
                                    alt={`${creator.name} — Finishers content creator`}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.05]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />
                            </div>

                            <div className="relative border-t border-white/5 p-5">
                                <div className="absolute inset-x-0 top-0 h-px w-0 bg-fin-400 transition-all duration-500 group-hover:w-full" />

                                <div className="text-[10px] font-black uppercase tracking-[0.22em] text-fin-400">
                                    Creator
                                </div>
                                <h2 className="font-display mt-1.5 text-2xl font-black uppercase italic text-white">
                                    {creator.name}
                                </h2>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    {creator.links.map((link) => (
                                        <a
                                            key={link.href}
                                            href={link.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="border border-fin-400/30 bg-fin-400/10 px-3.5 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-fin-300 transition duration-300 hover:bg-fin-400 hover:text-abyss"
                                        >
                                            {link.label} ↗
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </main>
    )
}
