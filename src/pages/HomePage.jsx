import { Helmet } from 'react-helmet-async'
import Hero from '../components/Hero'
import StatsStrip from '../components/StatsStrip'
import IdentitySection from '../components/IdentitySection'
import TeamsSection from '../components/TeamsSection'
import MiddleBar from '../components/MiddleBar'
import FounderSection from '../components/FounderSection'
import SponsorsSection from '../components/SponsorsSection'
import ContactSection from '../components/ContactSection'

export default function HomePage() {
    return (
        <div className="min-h-screen bg-abyss text-white">
            <Helmet>
                <title>Finishers Esports | Oceania Competitive Gaming Organisation</title>
                <meta
                    name="description"
                    content="Finishers Esports is an Oceania-based esports organisation built around competitive gaming, community, and high-level teams."
                />
                <link rel="canonical" href="https://finishers.com.au/" />
            </Helmet>

            <h1 className="sr-only">
                Finishers Esports — Oceania Competitive Gaming Organisation
            </h1>

            <Hero />
            <StatsStrip />
            <IdentitySection />
            <TeamsSection />
            <MiddleBar />
            <FounderSection />
            <SponsorsSection />
            <ContactSection />
        </div>
    )
}
