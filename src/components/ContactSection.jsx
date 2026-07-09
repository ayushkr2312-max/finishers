import { useState } from 'react'
import { FaInstagram, FaYoutube, FaDiscord, FaTiktok, FaXTwitter } from 'react-icons/fa6'
import { HiOutlineMail } from 'react-icons/hi'
import Reveal from './Reveal'
import SectionBackdrop from './SectionBackdrop'

const API_URL = import.meta.env.VITE_API_URL

const socialLinks = [
    {
        name: 'Instagram',
        href: 'https://www.instagram.com/finishersesportsoce/',
        icon: FaInstagram,
    },
    {
        name: 'YouTube',
        href: 'https://www.youtube.com/@FinishersSports',
        icon: FaYoutube,
    },
    {
        name: 'X',
        href: 'https://x.com/finishersesport',
        icon: FaXTwitter,
    },
    {
        name: 'TikTok',
        href: 'https://www.tiktok.com/@finishersesport?_r=1&_t=ZS-94Gk8IcbpLw',
        icon: FaTiktok,
    },
    {
        name: 'Discord',
        href: 'https://discord.gg/FJbus7KuE',
        icon: FaDiscord,
    },
]

const inputClass =
    'h-12 w-full border border-white/10 bg-abyss px-4 text-sm text-white outline-none transition duration-300 placeholder:text-steel-500 focus:border-fin-400 focus:shadow-[0_0_16px_rgba(77,185,255,0.15)]'

const labelClass =
    'mb-2.5 block text-[10px] font-black uppercase tracking-[0.22em] text-steel-500'

export default function ContactSection() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    })

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [status, setStatus] = useState({ type: '', message: '' })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        setStatus({ type: '', message: '' })

        try {
            const res = await fetch(`${API_URL}/api/contact`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            })

            const text = await res.text()
            let data = {}

            try {
                data = text ? JSON.parse(text) : {}
            } catch {
                throw new Error(`Server returned a non-JSON response: ${text || 'empty response'}`)
            }

            if (!res.ok) {
                throw new Error(data.message || 'Failed to send message')
            }

            setStatus({
                type: 'success',
                message: 'Message sent successfully. We’ll get back to you soon.',
            })

            setFormData({
                name: '',
                email: '',
                subject: '',
                message: '',
            })
        } catch (error) {
            setStatus({
                type: 'error',
                message: error.message || 'Something went wrong. Please try again.',
            })
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <section id="contact" className="relative overflow-hidden border-t border-white/5 bg-navy-950 py-20 md:py-28">
            <SectionBackdrop glow="left" />

            <div className="relative mx-auto grid max-w-[1280px] gap-14 px-6 md:px-8 lg:grid-cols-[1fr_440px]">
                <Reveal>
                    <div className="mb-5 inline-flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.3em] text-fin-400">
                        <span className="inline-block h-px w-8 bg-fin-400" />
                        Contact
                    </div>

                    <h2 className="font-display mb-8 text-5xl font-black uppercase italic leading-none text-white md:text-7xl">
                        Get In Touch
                    </h2>

                    <p className="max-w-xl text-base leading-8 text-steel-300 md:text-lg md:leading-9">
                        Whether you want to partner with the club, enquire about content,
                        or discuss competition, contact us using the form or through our email.
                        We’re always open to hearing from you!
                    </p>

                    <div className="mt-12 space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center border border-white/10 bg-navy-900 text-fin-400">
                                <HiOutlineMail className="text-xl" />
                            </div>
                            <div>
                                <div className="text-[10px] font-black uppercase tracking-[0.22em] text-steel-500">
                                    Email Us
                                </div>
                                <div className="text-lg font-black italic md:text-2xl">
                                    <a
                                        href="mailto:finisherssports@gmail.com"
                                        className="transition hover:text-fin-300"
                                    >
                                        finisherssports@gmail.com
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center border border-white/10 bg-navy-900 text-fin-400">
                                <FaDiscord className="text-xl" />
                            </div>
                            <div>
                                <div className="text-[10px] font-black uppercase tracking-[0.22em] text-steel-500">
                                    Join Community
                                </div>
                                <div className="text-lg font-black italic md:text-2xl">
                                    <a
                                        href="https://discord.gg/FJbus7KuE"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="transition hover:text-fin-300"
                                    >
                                        Discord Server
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 flex flex-wrap gap-3">
                        {socialLinks.map((item) => {
                            const Icon = item.icon

                            return (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={item.name}
                                    title={item.name}
                                    className="flex h-12 w-12 items-center justify-center border border-white/10 bg-navy-900 text-lg text-steel-300 transition duration-300 hover:border-fin-400/60 hover:text-fin-300 hover:shadow-[0_0_20px_rgba(77,185,255,0.25)]"
                                >
                                    <Icon />
                                </a>
                            )
                        })}
                    </div>
                </Reveal>

                <Reveal delay={0.12}>
                    <form
                        onSubmit={handleSubmit}
                        className="hud-corners border border-white/10 bg-navy-900 p-7 md:p-8"
                    >
                        <div className="mb-6 text-[10px] font-black uppercase tracking-[0.3em] text-fin-400">
                            Send an Enquiry
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div>
                                <label htmlFor="contact-name" className={labelClass}>
                                    Name
                                </label>
                                <input
                                    id="contact-name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    autoComplete="name"
                                    className={inputClass}
                                />
                            </div>

                            <div>
                                <label htmlFor="contact-email" className={labelClass}>
                                    Email
                                </label>
                                <input
                                    id="contact-email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    autoComplete="email"
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div className="mt-5">
                            <label htmlFor="contact-subject" className={labelClass}>
                                Subject
                            </label>
                            <input
                                id="contact-subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                className={inputClass}
                            />
                        </div>

                        <div className="mt-5">
                            <label htmlFor="contact-message" className={labelClass}>
                                Message
                            </label>
                            <textarea
                                id="contact-message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="6"
                                required
                                className="w-full resize-none border border-white/10 bg-abyss px-4 py-3 text-sm text-white outline-none transition duration-300 placeholder:text-steel-500 focus:border-fin-400 focus:shadow-[0_0_16px_rgba(77,185,255,0.15)]"
                            />
                        </div>

                        {status.message && (
                            <div
                                role="status"
                                className={`mt-5 border px-4 py-3 text-sm font-medium ${
                                    status.type === 'success'
                                        ? 'border-green-400/30 bg-green-400/10 text-green-300'
                                        : 'border-red-400/30 bg-red-400/10 text-red-300'
                                }`}
                            >
                                {status.message}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`mt-6 flex h-13 min-h-12 w-full items-center justify-center gap-2 text-sm font-black uppercase italic tracking-[0.14em] transition duration-300 disabled:cursor-not-allowed disabled:opacity-60 ${
                                status.type === 'success'
                                    ? 'bg-green-400 text-abyss shadow-[0_0_22px_rgba(74,222,128,0.35)]'
                                    : 'bg-fin-400 text-abyss hover:bg-fin-300 hover:shadow-[0_0_22px_rgba(77,185,255,0.4)]'
                            }`}
                        >
                            {isSubmitting
                                ? 'Sending...'
                                : status.type === 'success'
                                ? 'Message Sent'
                                : 'Send Message'}
                        </button>
                    </form>
                </Reveal>
            </div>
        </section>
    )
}
