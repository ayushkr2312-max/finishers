import TeamPage from '../components/TeamPage'

import strategist1 from '../assets/rivalsplayericons/Adam Warlock Deluxe Avatar.webp'
import vanguard1 from '../assets/rivalsplayericons/Angela Deluxe Avatar.webp'
import duelist1 from '../assets/rivalsplayericons/Black Panther Deluxe Avatar.webp'
import duelist2 from '../assets/rivalsplayericons/Blade Deluxe Avatar.webp'
import vanguard2 from '../assets/rivalsplayericons/Bruce Banner Deluxe Avatar.webp'
import strategist2 from '../assets/rivalsplayericons/Cloak & Dagger Deluxe Avatar.webp'
import sub1v from '../assets/rivalsplayericons/Doctor Strange Deluxe Avatar.webp'
import sub2d from '../assets/rivalsplayericons/Daredevil Deluxe Avatar.webp'
import wfox from '../assets/rivalsplayericons/White Fox.webp'

const roster = [
    { role: 'Duelist', name: 'sixh', icon: duelist1 },
    { role: 'Duelist', name: 'pink', icon: duelist2 },
    { role: 'Vanguard', name: 'Oxfile', icon: vanguard1 },
    { role: 'Vanguard', name: 'Saintamoto', icon: vanguard2 },
    { role: 'Strategist', name: 'dwarf', icon: strategist1 },
    { role: 'Strategist', name: 'Krig', icon: strategist2 },
    { role: 'Sub Vanguard', name: 'DarkArthas', icon: sub1v },
    { role: 'Sub Duelist', name: 'Mikey', icon: sub2d },
    { role: 'Sub Strategist', name: 'Azura', icon: wfox },
]

export default function MarvelRivalsPage() {
    return (
        <TeamPage
            title="Marvel Rivals"
            seasonTag="MR // 2026"
            description="A full stack of duelists, vanguards, and strategists taking the fight to the Oceania Marvel Rivals ladder."
            metaTitle="Finishers Marvel Rivals | Finishers Esports"
            metaDescription="Meet the Finishers Marvel Rivals roster representing Finishers Esports."
            canonical="https://finishers.com.au/teams/marvel-rivals"
            roster={roster}
            imageFit="cover"
            aspect="square"
        />
    )
}
