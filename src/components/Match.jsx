const Match = ({ team1, team2 }) => {
    return (
        <div className='match-card'>
            <div className='team-row'>
                <span>{team1.flag}</span>
                <span>{team1.name}</span>
            </div>

            <div className='team-row'>
                <span>{team2.flag}</span>
                <span>{team2.name}</span>
            </div>
        </div>
    );
};

export default Match;