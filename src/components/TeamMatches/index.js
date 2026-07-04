import {Component} from 'react'
import {Link} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import {PieChart, Pie, Cell, Legend} from 'recharts'

import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

import './index.css'

const COLORS = ['#28a745', '#dc3545', '#ffc107']

class TeamMatches extends Component {
  state = {
    teamBannerUrl: '',
    latestMatchDetails: {},
    recentMatches: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getTeamMatches()
  }

  getTeamMatches = async () => {
    const {match} = this.props
    const {id} = match.params

    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()

    const updatedLatestMatch = {
      competingTeam: data.latest_match_details.competing_team,
      competingTeamLogo: data.latest_match_details.competing_team_logo,
      date: data.latest_match_details.date,
      venue: data.latest_match_details.venue,
      result: data.latest_match_details.result,
      firstInnings: data.latest_match_details.first_innings,
      secondInnings: data.latest_match_details.second_innings,
      umpires: data.latest_match_details.umpires,
      manOfTheMatch: data.latest_match_details.man_of_the_match,
    }

    const updatedRecentMatches = data.recent_matches.map(each => ({
      id: each.id,
      competingTeam: each.competing_team,
      competingTeamLogo: each.competing_team_logo,
      result: each.result,
      matchStatus: each.match_status,
    }))

    this.setState({
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails: updatedLatestMatch,
      recentMatches: updatedRecentMatches,
      isLoading: false,
    })
  }

  renderLoader = () => (
    <div data-testid="loader">
      <Loader type="Oval" color="#ffffff" height={50} width={50} />
    </div>
  )

  render() {
    const {
      teamBannerUrl,
      latestMatchDetails,
      recentMatches,
      isLoading,
    } = this.state

    if (isLoading) {
      return (
        <div data-testid="loader">
          <Loader type="Oval" color="#ffffff" height={50} width={50} />
        </div>
      )
    }

    let won = 0
    let lost = 0
    let draw = 0

    recentMatches.forEach(each => {
      if (each.matchStatus === 'Won') {
        won += 1
      } else if (each.matchStatus === 'Lost') {
        lost += 1
      } else {
        draw += 1
      }
    })

    const chartData = [
      {name: 'Won', value: won},
      {name: 'Lost', value: lost},
      {name: 'Draw', value: draw},
    ]

    return (
      <div className="team-matches-container">
        <Link to="/">
          <button type="button" className="back-button">
            Back
          </button>
        </Link>

        <img src={teamBannerUrl} alt="team banner" className="team-banner" />

        <LatestMatch latestMatchDetails={latestMatchDetails} />

        <h1 className="recent-heading">Recent Matches</h1>

        <ul className="recent-matches-list">
          {recentMatches.map(each => (
            <MatchCard key={each.id} matchDetails={each} />
          ))}
        </ul>

        <h1 className="chart-heading">Match Statistics</h1>

        <PieChart width={300} height={300}>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={120}
          >
            {chartData.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>

          <Legend />
        </PieChart>
      </div>
    )
  }
}

export default TeamMatches
