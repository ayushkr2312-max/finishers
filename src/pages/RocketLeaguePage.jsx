import TeamPage from '../components/TeamPage'

import icon1 from '../assets/rocketleagueicons/1.webp'
import icon2 from '../assets/rocketleagueicons/2.webp'
import icon3 from '../assets/rocketleagueicons/3.webp'

const roster = [
    { role: 'Player', name: 'Scythe', icon: icon1 },
    { role: 'Player', name: 'Swtyy', icon: icon2 },
    { role: 'Player', name: 'Jenko', icon: icon3 },
]

export default function RocketLeaguePage() {
    return (
        <TeamPage
            title="Rocket League"
            seasonTag="RL // 2026"
            description="High-octane mechanics from kickoff to overtime — the Finishers Rocket League trio."
            metaTitle="Finishers Rocket League | Finishers Esports"
            metaDescription="Meet the Finishers Rocket League roster representing Finishers Esports."
            canonical="https://finishers.com.au/teams/rocket-league"
            roster={roster}
            imageFit="cover"
            aspect="square"
        />
    )
}
