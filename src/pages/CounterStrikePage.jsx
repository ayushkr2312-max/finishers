import TeamPage from '../components/TeamPage'
import icon from '../assets/csplayericons/counter-strike-2.png'

const roster = [
    { role: 'Player', name: 'HuHu', icon },
    { role: 'Player', name: 'Lukas', icon },
    { role: 'IGL', name: 'Lukang', icon },
    { role: 'Player', name: 'Gl0w', icon },
    { role: 'Player', name: 'TryPhil', icon },
]

export default function CounterStrikePage() {
    return (
        <TeamPage
            title="Counter Strike 2"
            seasonTag="CS2 // 2026"
            description="Precision riflework, utility, and calculated executes — the Finishers CS2 roster competing in the Oceania scene."
            metaTitle="Finishers Counter Strike | Finishers Esports"
            metaDescription="Meet the Finishers CS2 roster representing Finishers Esports in the Oceania competitive gaming scene."
            canonical="https://finishers.com.au/teams/counter-strike"
            roster={roster}
            imageFit="contain"
            aspect="square"
        />
    )
}
