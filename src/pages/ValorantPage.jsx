import TeamPage from '../components/TeamPage'

import kakashiiIcon from '../assets/valplayericons/chamber.png'
import kashIcon from '../assets/valplayericons/sova.webp'
import nafehIcon from '../assets/valplayericons/omen.webp'
import nemuiIcon from '../assets/valplayericons/harbor.png'
import novaeIcon from '../assets/valplayericons/jett.webp'

const roster = [
    { role: 'Flex / Smokes', name: 'Bao', icon: nafehIcon },
    { role: 'Senti / Flex', name: 'Onob', icon: kakashiiIcon },
    { role: 'Scan / Flex', name: 'Scram', icon: kashIcon },
    { role: 'IGL / Duelist', name: 'Bonobo', icon: novaeIcon },
    { role: 'Duelist', name: 'Active', icon: nemuiIcon },
    { role: 'Sub', name: 'Geo', icon: novaeIcon },
]

export default function ValorantPage() {
    return (
        <TeamPage
            title="Valorant OCE"
            seasonTag="VCL // 2026"
            description="Our tactical FPS core competing across the Oceania Valorant circuit — built on discipline, utility, and clutch factor."
            metaTitle="Finishers Valorant OCE | Finishers Esports"
            metaDescription="Meet the Finishers Valorant OCE rosters representing Finishers Esports in the Oceania competitive gaming scene."
            canonical="https://finishers.com.au/teams/valorant"
            roster={roster}
            imageFit="cover"
        />
    )
}
