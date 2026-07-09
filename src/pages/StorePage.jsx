import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import SectionBackdrop from '../components/SectionBackdrop'
import teeFront from '../assets/productphotos/finteefront.webp'
import teeBack from '../assets/productphotos/finteeback.webp'

const products = [
    {
        id: 1,
        name: 'Finishers Jersey',
        price: 'Coming Soon',
        description:
            'Official Finishers esports apparel. Final product link pending from True Apparel.',
        image: teeFront,
        hoverImage: teeBack,
        buyUrl: '#',
        status: 'Coming Soon',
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

export default function StorePage() {
    return (
        <main className="relative min-h-screen overflow-hidden border-t border-white/5 bg-abyss pb-20 pt-14 md:pt-16">
            <Helmet>
                <title>Official Store | Finishers Esports</title>
                <meta
                    name="description"
                    content="Official Finishers Esports merchandise — rep the shark with jerseys and apparel fulfilled through True Apparel."
                />
                <link rel="canonical" href="https://finishers.com.au/store" />
            </Helmet>

            <SectionBackdrop glow="top" grid ghost="Merch" />

            <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-8">
                <Reveal>
                    <div className="mb-5 flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.3em] text-fin-400">
                        <span className="inline-block h-px w-8 bg-fin-400" />
                        Official Store
                    </div>

                    <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                        <h1 className="font-display text-5xl font-black uppercase italic leading-[0.9] text-white md:text-7xl">
                            Rep The Shark
                        </h1>

                        <div className="font-display text-3xl font-black uppercase italic text-white/10 md:text-5xl">
                            Merch // 2026
                        </div>
                    </div>

                    <p className="mb-12 max-w-2xl text-sm leading-7 text-steel-400 md:text-base">
                        Official Finishers merchandise is fulfilled through our apparel partner.
                        When available, clicking buy will take you to the external True Apparel
                        storefront to complete your order.
                    </p>
                </Reveal>

                <motion.div
                    variants={gridVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: '-60px' }}
                    className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {products.map((product) => {
                        const available = product.buyUrl && product.buyUrl !== '#'

                        return (
                            <motion.article
                                key={product.id}
                                variants={cardVariants}
                                className="group overflow-hidden border border-white/8 bg-navy-900 transition duration-300 hover:-translate-y-1.5 hover:border-fin-400/50 hover:shadow-[0_0_28px_rgba(77,185,255,0.16)]"
                            >
                                <div className="relative aspect-square overflow-hidden bg-abyss">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition duration-500 group-hover:opacity-0"
                                    />
                                    {product.hoverImage && (
                                        <img
                                            src={product.hoverImage}
                                            alt={`${product.name} — back view`}
                                            loading="lazy"
                                            className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
                                        />
                                    )}

                                    <div className="absolute left-4 top-4 border border-fin-400/30 bg-abyss/80 px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.24em] text-fin-300 backdrop-blur-sm">
                                        {product.status}
                                    </div>
                                </div>

                                <div className="relative border-t border-white/5 p-5">
                                    <div className="absolute inset-x-0 top-0 h-px w-0 bg-fin-400 transition-all duration-500 group-hover:w-full" />

                                    <h2 className="font-display text-2xl font-black uppercase italic leading-none text-white">
                                        {product.name}
                                    </h2>

                                    <p className="mt-3 min-h-[66px] text-sm leading-6 text-steel-400">
                                        {product.description}
                                    </p>

                                    <div className="mt-4 text-xl font-black text-white">
                                        {product.price}
                                    </div>

                                    {available ? (
                                        <a
                                            href={product.buyUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="mt-5 flex min-h-12 w-full items-center justify-center bg-fin-400 px-5 py-3 text-[11px] font-black uppercase italic tracking-[0.18em] text-abyss transition duration-300 hover:bg-fin-300 hover:shadow-[0_0_22px_rgba(77,185,255,0.4)]"
                                        >
                                            Buy Through True Apparel
                                        </a>
                                    ) : (
                                        <button
                                            type="button"
                                            disabled
                                            className="mt-5 flex min-h-12 w-full cursor-not-allowed items-center justify-center border border-white/10 bg-white/[0.03] px-5 py-3 text-[11px] font-black uppercase italic tracking-[0.18em] text-steel-500"
                                        >
                                            Dropping Soon
                                        </button>
                                    )}
                                </div>
                            </motion.article>
                        )
                    })}

                    {/* next drop teaser */}
                    <motion.div
                        variants={cardVariants}
                        className="hud-corners flex min-h-[420px] flex-col items-center justify-center gap-4 border border-dashed border-white/10 bg-white/[0.01] p-8 text-center"
                    >
                        <div className="font-display text-4xl font-black italic text-white/10">
                            ??
                        </div>
                        <div className="text-[11px] font-black uppercase tracking-[0.3em] text-steel-500">
                            Next Drop // TBA
                        </div>
                        <p className="max-w-[240px] text-sm leading-6 text-steel-500">
                            More official Finishers gear is in the works. Follow our socials for the reveal.
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </main>
    )
}
