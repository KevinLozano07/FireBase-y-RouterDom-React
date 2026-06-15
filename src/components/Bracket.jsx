import '../layout.css';
import '../bracket.css';

import MatchPair from './MatchPair';

import {
    TEAMS,
    R16_MATCHES,
    QF_MATCHES,
    SF_MATCHES,
    FINAL_MATCH,
    THIRD_MATCH
} from '../data/data';

const Bracket = () => {
    return (
        <main className='bracket-page'>
            <div className='bracket-scroll-wrapper'>
                <div className='bracket-grid'>

                    <section className='phase'>
                        <h2 className='phase-title'>
                            Octavos de Final
                        </h2>

                        <div className='match-column'>
                            {R16_MATCHES.map(match => (
                                <MatchPair
                                    key={match.id}
                                    match={match}
                                    team1={TEAMS[match.t1Key]}
                                    team2={TEAMS[match.t2Key]}
                                />
                            ))}
                        </div>
                    </section>

                    <div
                        className='connectors-col'
                        aria-hidden='true'
                    ></div>

                    <section className='phase'>
                        <h2 className='phase-title'>
                            Cuartos de Final
                        </h2>

                        <div className='match-column'>
                            {QF_MATCHES.map(match => (
                                <MatchPair
                                    key={match.id}
                                    match={match}
                                />
                            ))}
                        </div>
                    </section>

                    <div
                        className='connectors-col'
                        aria-hidden='true'
                    ></div>

                    <section className='phase'>
                        <h2 className='phase-title'>
                            Semifinales
                        </h2>

                        <div className='match-column'>
                            {SF_MATCHES.map(match => (
                                <MatchPair
                                    key={match.id}
                                    match={match}
                                />
                            ))}
                        </div>
                    </section>

                    <div
                        className='connectors-col'
                        aria-hidden='true'
                    ></div>

                    <section className='phase phase--final'>
                        <h2 className='phase-title phase-title--gold'>
                            Final
                        </h2>

                        <div className='match-column'>
                            <MatchPair
                                match={FINAL_MATCH}
                            />
                        </div>

                        <h2
                            className='phase-title phase-title--bronze'
                            style={{ marginTop: '2.5rem' }}
                        >
                            3er Puesto
                        </h2>

                        <div className='match-column'>
                            <MatchPair
                                match={THIRD_MATCH}
                            />
                        </div>
                    </section>

                </div>
            </div>
        </main>
    );
};

export default Bracket;