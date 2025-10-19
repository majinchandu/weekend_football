import React, { useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaExchangeAlt } from 'react-icons/fa';
import PlayerCard from './PlayerCard';
import '../styles/PlayerPanel.css';

const PlayerPanel = ({ 
  players, 
  onAddPlayer, 
  onEditPlayer, 
  onDeletePlayer, 
  onChangeTeam,
  team1PlayersOnField,
  team2PlayersOnField 
}) => {
  const [newPlayerName, setNewPlayerName] = useState('');
  const [editingPlayer, setEditingPlayer] = useState(null);
  const [editName, setEditName] = useState('');
  const [selectedRole, setSelectedRole] = useState('MF');
  const [selectedTeam, setSelectedTeam] = useState('team1');

  const handleAddPlayer = () => {
    if (newPlayerName.trim()) {
      onAddPlayer({
        name: newPlayerName.trim(),
        role: selectedRole,
        team: selectedTeam
      });
      setNewPlayerName('');
    }
  };

  const handleEditPlayer = (player) => {
    setEditingPlayer(player.id);
    setEditName(player.name);
  };

  const handleSaveEdit = (playerId) => {
    if (editName.trim()) {
      onEditPlayer(playerId, editName.trim());
      setEditingPlayer(null);
      setEditName('');
    }
  };

  const handleCancelEdit = () => {
    setEditingPlayer(null);
    setEditName('');
  };

  const team1Players = players.filter(p => p.team === 'team1');
  const team2Players = players.filter(p => p.team === 'team2');

  return (
    <div className="player-panel">
      <div className="panel-header">
        <h2>Player Management</h2>
      </div>

      {/* Add Player Form */}
      <div className="add-player-form">
        <h3>Add New Player</h3>
        <input
          type="text"
          placeholder="Player Name"
          value={newPlayerName}
          onChange={(e) => setNewPlayerName(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAddPlayer()}
          className="player-input"
        />
        <div className="form-row">
          <select 
            value={selectedRole} 
            onChange={(e) => setSelectedRole(e.target.value)}
            className="role-select"
          >
            <option value="GK">Goalkeeper</option>
            <option value="DF">Defender</option>
            <option value="MF">Midfielder</option>
            <option value="FW">Forward</option>
          </select>
          <select 
            value={selectedTeam} 
            onChange={(e) => setSelectedTeam(e.target.value)}
            className="team-select"
          >
            <option value="team1">Team 1</option>
            <option value="team2">Team 2</option>
          </select>
        </div>
        <button onClick={handleAddPlayer} className="add-button">
          <FaPlus /> Add Player
        </button>
      </div>

      {/* Team 1 Players */}
      <div className="team-section">
        <div className="team-header team1-header">
          <h3>Team 1 Players ({team1Players.length})</h3>
        </div>
        <div className="players-list">
          {team1Players.map(player => (
            <div key={player.id} className="player-item">
              {editingPlayer === player.id ? (
                <div className="edit-player-form">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSaveEdit(player.id)}
                    className="edit-input"
                    autoFocus
                  />
                  <div className="edit-actions">
                    <button onClick={() => handleSaveEdit(player.id)} className="save-btn">Save</button>
                    <button onClick={handleCancelEdit} className="cancel-btn">Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <PlayerCard player={player} isOnField={false} showDelete={false} />
                  <div className="player-actions">
                    <button 
                      onClick={() => handleEditPlayer(player)}
                      className="icon-button edit"
                      title="Edit player"
                    >
                      <FaEdit />
                    </button>
                    <button 
                      onClick={() => onChangeTeam(player.id, 'team2')}
                      className="icon-button swap"
                      title="Move to Team 2"
                    >
                      <FaExchangeAlt />
                    </button>
                    <button 
                      onClick={() => onDeletePlayer(player.id)}
                      className="icon-button delete"
                      title="Delete player"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Team 2 Players */}
      <div className="team-section">
        <div className="team-header team2-header">
          <h3>Team 2 Players ({team2Players.length})</h3>
        </div>
        <div className="players-list">
          {team2Players.map(player => (
            <div key={player.id} className="player-item">
              {editingPlayer === player.id ? (
                <div className="edit-player-form">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSaveEdit(player.id)}
                    className="edit-input"
                    autoFocus
                  />
                  <div className="edit-actions">
                    <button onClick={() => handleSaveEdit(player.id)} className="save-btn">Save</button>
                    <button onClick={handleCancelEdit} className="cancel-btn">Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <PlayerCard player={player} isOnField={false} showDelete={false} />
                  <div className="player-actions">
                    <button 
                      onClick={() => handleEditPlayer(player)}
                      className="icon-button edit"
                      title="Edit player"
                    >
                      <FaEdit />
                    </button>
                    <button 
                      onClick={() => onChangeTeam(player.id, 'team1')}
                      className="icon-button swap"
                      title="Move to Team 1"
                    >
                      <FaExchangeAlt />
                    </button>
                    <button 
                      onClick={() => onDeletePlayer(player.id)}
                      className="icon-button delete"
                      title="Delete player"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlayerPanel;

