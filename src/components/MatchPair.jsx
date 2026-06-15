const MatchPair = ({ match, team1, team2 }) => {
    return (
        <div
            className="match-pair"
            data-match-id={match.id}
        >
            <div
                className={`match-slot ${!team1 ? 'match-slot--empty' : ''}`}
            >
                <span className="slot-number">
                    {match.label}
                </span>

                <span
                    className="slot-flag"
                    aria-hidden="true"
                >
                    {team1?.flag ?? ''}
                </span>

                <span
                    className={`slot-name ${
                        !team1 ? 'slot-name--placeholder' : ''
                    }`}
                >
                    {team1?.name ?? 'Por definir'}
                </span>

                <span className="slot-score"></span>
            </div>

            <div
                className={`match-slot ${!team2 ? 'match-slot--empty' : ''}`}
            >
                <span className="slot-number"></span>

                <span
                    className="slot-flag"
                    aria-hidden="true"
                >
                    {team2?.flag ?? ''}
                </span>

                <span
                    className={`slot-name ${
                        !team2 ? 'slot-name--placeholder' : ''
                    }`}
                >
                    {team2?.name ?? 'Por definir'}
                </span>

                <span className="slot-score"></span>
            </div>
        </div>
    );
};

export default MatchPair;