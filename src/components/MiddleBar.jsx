import { motion } from 'framer-motion'

const text =
    'FINISHERS ESPORTS (FIN) COMPETES AT THE HIGHEST LEVEL OF TACTICAL PLAY. BORN FROM THE GRIND, DRIVEN BY DATA, AND BUILT FOR THE WIN. JOIN THE LEGACY.'

export default function MiddleBar() {
    const marqueeItems = [text, text, text]

    return (
        <div className="relative overflow-hidden border-y border-fin-300/40 bg-fin-400 text-abyss">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-fin-400 to-transparent md:w-24" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-fin-400 to-transparent md:w-24" />

            <motion.div
                className="flex w-max items-center py-3.5"
                animate={{ x: ['0%', '-33.3333%'] }}
                transition={{ duration: 40, ease: 'linear', repeat: Infinity }}
            >
                {marqueeItems.map((item, index) => (
                    <div
                        key={index}
                        className="flex shrink-0 items-center gap-6 px-6 text-[10px] font-black uppercase tracking-[0.24em] md:text-xs"
                    >
                        <span>{item}</span>
                        <span aria-hidden="true">///</span>
                    </div>
                ))}
            </motion.div>
        </div>
    )
}
