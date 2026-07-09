import TeamPage from '../components/TeamPage'

const roster = [
    { role: 'Player', name: 'Player 1' },
    { role: 'Player', name: 'Player 2' },
    { role: 'Player', name: 'Player 3' },
    { role: 'Player', name: 'Player 4' },
    { role: 'Player', name: 'Player 5' },
]

export default function GameChangersPage() {
    return (
        <TeamPage
            title="Game Changers"
            seasonTag="GC // 2026"
            description="Representing Finishers in the Game Changers circuit — roster reveal coming soon."
            metaTitle="Finishers Game Changers | Finishers Esports"
            metaDescription="Meet the Finishers Game Changers roster representing Finishers Esports in the Oceania competitive gaming scene."
            canonical="https://finishers.com.au/teams/game-changers"
            roster={roster}
            imageFit="contain"
        />
    )
}
