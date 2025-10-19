import React from 'react';
import { FaSync } from 'react-icons/fa';
import { teamSizes, formations } from '../data/formations';
import '../styles/TeamConfig.css';

const TeamConfig = ({ 
  teamSize, 
  onTeamSizeChange, 
  team1Formation, 
  team2Formation,
  onTeam1FormationChange,
  onTeam2FormationChange,
  onApplyFormation,
  team1PlayerCount,
  team2PlayerCount
}) => {
  const availableFormations = teamSize ? Object.keys(formations[teamSize] || {}) : [];
  const requiredPlayers = teamSize ? teamSizes.find(t => t.value === teamSize)?.playersPerTeam || 0 : 0;

  return (
    <div className="team-config">
      <div className="config-header">
        <h2>Match Configuration</h2>
      </div>

      <div className="config-section">
        <label className="config-label">Team Size</label>
        <select 
          value={teamSize} 
          onChange={(e) => onTeamSizeChange(e.target.value)}
          className="config-select"
        >
          {teamSizes.map(size => (
            <option key={size.value} value={size.value}>
              {size.label}
            </option>
          ))}
        </select>
        <div className="team-size-info">
          <small>Each team needs {requiredPlayers} players for this formation</small>
        </div>
      </div>

      <div className="formations-section">
        <div className="formation-config">
          <h3 className="team1-color">Team 1 Formation</h3>
          <div className="player-count-badge">
            <span className={team1PlayerCount >= requiredPlayers ? 'sufficient' : 'insufficient'}>
              {team1PlayerCount}/{requiredPlayers} players
            </span>
          </div>
          <select 
            value={team1Formation} 
            onChange={(e) => onTeam1FormationChange(e.target.value)}
            className="config-select"
          >
            <option value="">Select Formation</option>
            {availableFormations.map(formation => (
              <option key={formation} value={formation}>
                {formations[teamSize][formation].name}
              </option>
            ))}
          </select>
          <button 
            onClick={() => onApplyFormation('team1')}
            disabled={!team1Formation || team1PlayerCount < requiredPlayers}
            className="apply-button team1-btn"
            title={team1PlayerCount < requiredPlayers ? `Add ${requiredPlayers - team1PlayerCount} more player(s) to Team 1` : 'Apply formation'}
          >
            <FaSync /> Apply to Team 1
          </button>
        </div>

        <div className="formation-config">
          <h3 className="team2-color">Team 2 Formation</h3>
          <div className="player-count-badge">
            <span className={team2PlayerCount >= requiredPlayers ? 'sufficient' : 'insufficient'}>
              {team2PlayerCount}/{requiredPlayers} players
            </span>
          </div>
          <select 
            value={team2Formation} 
            onChange={(e) => onTeam2FormationChange(e.target.value)}
            className="config-select"
          >
            <option value="">Select Formation</option>
            {availableFormations.map(formation => (
              <option key={formation} value={formation}>
                {formations[teamSize][formation].name}
              </option>
            ))}
          </select>
          <button 
            onClick={() => onApplyFormation('team2')}
            disabled={!team2Formation || team2PlayerCount < requiredPlayers}
            className="apply-button team2-btn"
            title={team2PlayerCount < requiredPlayers ? `Add ${requiredPlayers - team2PlayerCount} more player(s) to Team 2` : 'Apply formation'}
          >
            <FaSync /> Apply to Team 2
          </button>
        </div>
      </div>

      <div className="substitutes-info">
        <h3>Substitutes</h3>
        <p>Players not assigned to the field will be available as substitutes. Drag them onto the field to use them.</p>
      </div>
    </div>
  );
};

export default TeamConfig;

