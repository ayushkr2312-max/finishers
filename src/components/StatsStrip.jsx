import CountUp from './CountUp'
import Reveal from './Reveal'
import SectionBackdrop from './SectionBackdrop'

const stats = [
    { label: 'Active Rosters', value: 5, pad: 2 },
    { label: 'Players Competing', value: 25, suffix: '+' },
    { label: 'Content Creators', value: 3, pad: 2 },
    { label: 'Home Region', static: 'OCE' },
]

export default function StatsStrip() {
    return (
        <section className="relative overflow-hidden border-t border-white/5 bg-abyss">
            <SectionBackdrop glow="center" crosshairs={false} />

            <Reveal y={14} className="relative">
                <div className="mx-auto grid max-w-[1280px] grid-cols-2 px-6 md:grid-cols-4 md:px-8">
                    {stats.map((stat, i) => (
                        <div
                            key={stat.label}
                            className={`flex flex-col items-center gap-2 py-10 text-center ${
                                i !== 0 ? 'md:border-l md:border-white/5' : ''
                            }`}
                        >
                            <div className="font-display text-4xl font-black italic text-white md:text-5xl">
                                {stat.static ? (
                                    <span className="text-fin-400">{stat.static}</span>
                                ) : (
                                    <CountUp to={stat.value} pad={stat.pad || 0} suffix={stat.suffix || ''} />
                                )}
                            </div>
                            <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-steel-500">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </Reveal>
        </section>
    )
}
