import './index.css'

const LatestMatch = props => {
  const {latestMatchDetails} = props

  const {
    competingTeam,
    competingTeamLogo,
    date,
    venue,
    result,
    firstInnings,
    secondInnings,
    umpires,
    manOfTheMatch,
  } = latestMatchDetails

  return (
    <div className="latest-match-container">
      <p>{competingTeam}</p>
      <p>{date}</p>
      <p>{venue}</p>
      <p>{result}</p>
      <p>{manOfTheMatch}</p>

      <img src={competingTeamLogo} alt={`latest match ${competingTeam}`} />

      <p>{firstInnings}</p>
      <p>{secondInnings}</p>

      <p>{umpires}</p>
    </div>
  )
}

export default LatestMatch
