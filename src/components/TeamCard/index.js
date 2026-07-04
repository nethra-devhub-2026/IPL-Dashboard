import {Link} from 'react-router-dom'
import './index.css'

const TeamCard = props => {
  const {teamDetails} = props
  const {id, name, teamImageUrl} = teamDetails

  return (
    <li className="team-card">
      <Link to={`/team-matches/${id}`} className="link-item">
        <img src={teamImageUrl} alt={`${name}`} />
        <p>{name}</p>
      </Link>
    </li>
  )
}

export default TeamCard
