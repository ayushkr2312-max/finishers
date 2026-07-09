import { Link } from 'react-router-dom'
import { FaInstagram, FaYoutube, FaDiscord, FaTiktok, FaXTwitter } from 'react-icons/fa6'
import logo from '../assets/finishers-logo.png'
import { teams } from '../data/teams'

const socialLinks = [
    { name: 'Instagram', href: 'https://www.instagram.com/finishersesportsoce/', icon: FaInstagram },
    { name: 'YouTube', href: 'https://www.youtube.com/@FinishersSports', icon: FaYoutube },
    { name: 'X', href: 'https://x.com/finishersesport', icon: FaXTwitter },
    { name: 'TikTok', href: 'https://www.tiktok.com/@finishersesport?_r=1&_t=ZS-94Gk8IcbpLw', icon: FaTiktok },
    { name: 'Discord', href: 'https://discord.gg/pq3qaavpcY', icon: FaDiscord },
]

const clubLinks = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/#founder' },
    { label: 'Teams', to: '/#teams' },
    { label: 'Partners', to: '/#partners' },
    { label: 'Contact', to: '/#contact' },
]

export default function Footer() {
    return (
        <footer className="relative border-t border-white/5 bg-abyss text-white">
            {/* top accent line */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-fin-400/50 to-transparent" />

            <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-8">
                <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
                    {/* brand */}
                    <div>
                        <div className="flex items-center gap-3">
                            <img src={logo} alt="Finishers logo" className="intro-logo h-10 w-auto" />
                            <span className="font-display text-2xl font-black uppercase italic tracking-wide">
                                Finishers
                            </span>
                        </div>
                        <p className="mt-4 max-w-xs text-sm leading-7 text-steel-400">
                            Oceania esports organisation built for competition, community,
                            and creators. We finish what we started.
                        </p>

                        <div className="mt-6 flex gap-2.5">
                            {socialLinks.map(({ name, href, icon: Icon }) => (
                                <a
                                    key={name}
                                    href={href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={name}
                                    title={name}
                                    className="flex h-10 w-10 items-center justify-center border border-white/10 bg-white/[0.03] text-sm text-steel-300 transition duration-300 hover:border-fin-400/60 hover:text-fin-300 hover:shadow-[0_0_16px_rgba(77,185,255,0.25)]"
                                >
                                    <Icon />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* club */}
                    <div>
                        <div className="mb-5 text-[11px] font-black uppercase tracking-[0.26em] text-steel-500">
                            The Club
                        </div>
                        <div className="flex flex-col gap-3 text-sm text-steel-300">
                            {clubLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    to={link.to}
                                    className="w-fit transition hover:text-fin-300"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* teams */}
                    <div>
                        <div className="mb-5 text-[11px] font-black uppercase tracking-[0.26em] text-steel-500">
                            Teams
                        </div>
                        <div className="flex flex-col gap-3 text-sm text-steel-300">
                            {teams.map((team) => (
                                <Link
                                    key={team.slug}
                                    to={team.path}
                                    className="w-fit transition hover:text-fin-300"
                                >
                                    {team.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* explore */}
                    <div>
                        <div className="mb-5 text-[11px] font-black uppercase tracking-[0.26em] text-steel-500">
                            Explore
                        </div>
                        <div className="flex flex-col gap-3 text-sm text-steel-300">
                            <Link to="/content-creators" className="w-fit transition hover:text-fin-300">
                                Content Creators
                            </Link>
                            <Link to="/store" className="w-fit transition hover:text-fin-300">
                                Store
                            </Link>
                            <a
                                href="mailto:finisherssports@gmail.com"
                                className="w-fit transition hover:text-fin-300"
                            >
                                finisherssports@gmail.com
                            </a>
                        </div>
                    </div>
                </div>

                {/* legal notice */}
                <div className="mt-14 border border-white/5 bg-navy-950 px-5 py-5 md:px-6">
                    <div className="mb-2 text-[10px] font-black uppercase tracking-[0.22em] text-fin-400">
                        Legal Notice
                    </div>
                    <p className="max-w-5xl text-xs leading-6 text-steel-500 md:text-sm">
                        Finishers is an independent esports organization and unofficial fan platform.
                        We are not affiliated with, endorsed by, or sponsored by Riot Games, Valve,
                        Marvel Games, NetEase Games, or their respective affiliates.
                        All game titles, characters, logos, icons, artwork, and related intellectual
                        property remain the property of their respective owners and are displayed for
                        editorial, informational, and community purposes only.
                    </p>
                </div>

                {/* bottom bar */}
                <div className="mt-8 flex flex-col gap-4 border-t border-white/5 pt-6 text-xs text-steel-500 md:flex-row md:items-center md:justify-between">
                    <span>© 2026 Finishers Esports. All rights reserved.</span>

                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">
                        OCE // We Finish What We Started
                    </span>
                </div>
            </div>
        </footer>
    )
}
