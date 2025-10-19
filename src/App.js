import React, { useState, useEffect, useRef } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import FootballField from './components/FootballField';
import PlayerPanel from './components/PlayerPanel';
import TeamConfig from './components/TeamConfig';
import DownloadButtons from './components/DownloadButtons';
import { formations } from './data/formations';
import './App.css';

function App() {
  const [players, setPlayers] = useState([]);
  const [team1PlayersOnField, setTeam1PlayersOnField] = useState([]);
  const [team2PlayersOnField, setTeam2PlayersOnField] = useState([]);
  const [teamSize, setTeamSize] = useState('11v11');
  const [team1Formation, setTeam1Formation] = useState('');
  const [team2Formation, setTeam2Formation] = useState('');
  const [nextPlayerId, setNextPlayerId] = useState(1);
  
  // Keep refs to always access latest state
  const playersRef = useRef(players);
  const team1Ref = useRef(team1PlayersOnField);
  const team2Ref = useRef(team2PlayersOnField);
  
  // Update refs whenever state changes
  useEffect(() => {
    playersRef.current = players;
    team1Ref.current = team1PlayersOnField;
    team2Ref.current = team2PlayersOnField;
  }, [players, team1PlayersOnField, team2PlayersOnField]);

  // Load from localStorage on mount (ONLY ONCE)
  const [hasLoaded, setHasLoaded] = useState(false);
  
  useEffect(() => {
    if (hasLoaded) return; // Prevent reloading
    
    console.log('🔄 Loading from localStorage...');
    const savedPlayers = localStorage.getItem('footballPlayers');
    const savedTeam1 = localStorage.getItem('team1OnField');
    const savedTeam2 = localStorage.getItem('team2OnField');
    const savedTeamSize = localStorage.getItem('teamSize');
    const savedTeam1Formation = localStorage.getItem('team1Formation');
    const savedTeam2Formation = localStorage.getItem('team2Formation');
    const savedNextId = localStorage.getItem('nextPlayerId');

    if (savedPlayers) {
      const parsed = JSON.parse(savedPlayers);
      console.log('📥 Loaded players:', parsed.length);
      setPlayers(parsed);
    }
    if (savedTeam1) {
      const parsed = JSON.parse(savedTeam1);
      console.log('📥 Loaded team1:', parsed.length);
      setTeam1PlayersOnField(parsed);
    }
    if (savedTeam2) {
      const parsed = JSON.parse(savedTeam2);
      console.log('📥 Loaded team2:', parsed.length);
      setTeam2PlayersOnField(parsed);
    }
    if (savedTeamSize) setTeamSize(savedTeamSize);
    if (savedTeam1Formation) setTeam1Formation(savedTeam1Formation);
    if (savedTeam2Formation) setTeam2Formation(savedTeam2Formation);
    if (savedNextId) setNextPlayerId(parseInt(savedNextId));
    
    setHasLoaded(true);
    console.log('✅ Loading complete');
  }, [hasLoaded]);

  // Save to localStorage whenever data changes (BUT ONLY AFTER INITIAL LOAD!)
  useEffect(() => {
    if (!hasLoaded) {
      console.log('⏸️ Skipping save (not loaded yet)');
      return; // Don't save until initial load is complete
    }
    
    console.log('💾 Saving to localStorage:', {
      playersCount: players.length,
      team1Count: team1PlayersOnField.length,
      team2Count: team2PlayersOnField.length
    });
    localStorage.setItem('footballPlayers', JSON.stringify(players));
    localStorage.setItem('team1OnField', JSON.stringify(team1PlayersOnField));
    localStorage.setItem('team2OnField', JSON.stringify(team2PlayersOnField));
    localStorage.setItem('teamSize', teamSize);
    localStorage.setItem('team1Formation', team1Formation);
    localStorage.setItem('team2Formation', team2Formation);
    localStorage.setItem('nextPlayerId', nextPlayerId.toString());
  }, [hasLoaded, players, team1PlayersOnField, team2PlayersOnField, teamSize, team1Formation, team2Formation, nextPlayerId]);

  const handleAddPlayer = ({ name, role, team }) => {
    const newPlayer = {
      id: nextPlayerId,
      name,
      role,
      team
    };
    setPlayers([...players, newPlayer]);
    setNextPlayerId(nextPlayerId + 1);
  };

  const handleEditPlayer = (playerId, newName) => {
    setPlayers(players.map(p => 
      p.id === playerId ? { ...p, name: newName } : p
    ));
  };

  const handleDeletePlayer = (playerId) => {
    setPlayers(players.filter(p => p.id !== playerId));
    setTeam1PlayersOnField(team1PlayersOnField.filter(p => p.player.id !== playerId));
    setTeam2PlayersOnField(team2PlayersOnField.filter(p => p.player.id !== playerId));
  };

  const handleChangeTeam = (playerId, newTeam) => {
    setPlayers(players.map(p => 
      p.id === playerId ? { ...p, team: newTeam } : p
    ));
    // Remove from field if changing team
    setTeam1PlayersOnField(team1PlayersOnField.filter(p => p.player.id !== playerId));
    setTeam2PlayersOnField(team2PlayersOnField.filter(p => p.player.id !== playerId));
  };

  const handleDropPlayer = (player, position, targetTeam, fromField) => {
    console.log('🎯 Drop player:', { 
      playerId: player.id, 
      playerName: player.name,
      position, 
      targetTeam, 
      fromField 
    });
    
    // USE REFS TO GET LATEST STATE!
    const currentPlayers = playersRef.current;
    console.log('📋 Players from REF:', currentPlayers.map(p => ({ id: p.id, name: p.name })));

    // Get the latest player data from REF (not stale closure)
    const currentPlayer = currentPlayers.find(p => p.id === player.id);
    if (!currentPlayer) {
      console.error('❌ Player not found in ref:', player.id);
      console.error('Available player IDs:', currentPlayers.map(p => p.id));
      return;
    }

    // Create updated player with new team
    const updatedPlayer = { ...currentPlayer, team: targetTeam };

    // Update player's team in main list
    setPlayers(prevPlayers => 
      prevPlayers.map(p => p.id === player.id ? updatedPlayer : p)
    );

    // Update both teams in a way that handles moving within same team or between teams
    if (targetTeam === 'team1') {
      // Remove from team2 if present
      setTeam2PlayersOnField(prev => prev.filter(p => p.player.id !== player.id));
      // Update team1: remove old position and add new position
      setTeam1PlayersOnField(prev => {
        const filtered = prev.filter(p => p.player.id !== player.id);
        const updated = [...filtered, { player: updatedPlayer, position }];
        console.log('✅ Team1 updated, player count:', updated.length);
        return updated;
      });
    } else {
      // Remove from team1 if present
      setTeam1PlayersOnField(prev => prev.filter(p => p.player.id !== player.id));
      // Update team2: remove old position and add new position
      setTeam2PlayersOnField(prev => {
        const filtered = prev.filter(p => p.player.id !== player.id);
        const updated = [...filtered, { player: updatedPlayer, position }];
        console.log('✅ Team2 updated, player count:', updated.length);
        return updated;
      });
    }
  };

  const handleRemovePlayer = (playerId) => {
    setTeam1PlayersOnField(team1PlayersOnField.filter(p => p.player.id !== playerId));
    setTeam2PlayersOnField(team2PlayersOnField.filter(p => p.player.id !== playerId));
  };

  const handleEditRole = (playerId, newRole) => {
    // Update in players list
    setPlayers(prevPlayers => 
      prevPlayers.map(p => p.id === playerId ? { ...p, role: newRole } : p)
    );
    
    // Update in team1 field
    setTeam1PlayersOnField(prev => 
      prev.map(item => 
        item.player.id === playerId ? { ...item, player: { ...item.player, role: newRole } } : item
      )
    );
    
    // Update in team2 field
    setTeam2PlayersOnField(prev => 
      prev.map(item => 
        item.player.id === playerId ? { ...item, player: { ...item.player, role: newRole } } : item
      )
    );
  };

  const handleApplyFormation = (team) => {
    const formation = team === 'team1' ? team1Formation : team2Formation;
    if (!formation || !formations[teamSize] || !formations[teamSize][formation]) {
      alert('Please select a valid formation');
      return;
    }

    const formationPositions = formations[teamSize][formation].positions;
    const teamPlayers = players.filter(p => p.team === team);

    if (teamPlayers.length < formationPositions.length) {
      alert(`You need at least ${formationPositions.length} players in ${team === 'team1' ? 'Team 1' : 'Team 2'} to apply this formation.\n\nCurrent players in this team: ${teamPlayers.length}\nRequired for formation: ${formationPositions.length}\n\nPlease add ${formationPositions.length - teamPlayers.length} more player(s) to this team.`);
      return;
    }

    // Sort players by role to match formation positions
    const roleOrder = ['GK', 'DF', 'MF', 'FW'];
    const sortedPlayers = [...teamPlayers].sort((a, b) => {
      return roleOrder.indexOf(a.role) - roleOrder.indexOf(b.role);
    });

    // Create a deep copy of players to ensure fresh references
    const playersWithPositions = formationPositions.map((pos, index) => {
      const sourcePlayer = sortedPlayers[index] || teamPlayers[index];
      return {
        player: { ...sourcePlayer }, // Create a fresh copy
        position: { x: pos.x, y: pos.y }
      };
    });

    if (team === 'team1') {
      setTeam1PlayersOnField(playersWithPositions);
    } else {
      setTeam2PlayersOnField(playersWithPositions);
    }
  };

  const handleTeamSizeChange = (newSize) => {
    setTeamSize(newSize);
    setTeam1Formation('');
    setTeam2Formation('');
  };

  const handleClearAllData = () => {
    if (window.confirm('Are you sure you want to clear all data? This will remove all players and formations. This action cannot be undone.')) {
      // Clear all state
      setPlayers([]);
      setTeam1PlayersOnField([]);
      setTeam2PlayersOnField([]);
      setTeamSize('11v11');
      setTeam1Formation('');
      setTeam2Formation('');
      setNextPlayerId(1);
      
      // Clear localStorage
      localStorage.clear();
      
      alert('All data has been cleared!');
    }
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="app">
        <header className="app-header">
          <div className="header-content">
            <h1>⚽ Weekend Football Manager</h1>
            <p>Organize your weekend matches with friends!</p>
            <button onClick={handleClearAllData} className="clear-data-button">
              🗑️ Clear All Data
            </button>
          </div>
        </header>

        <div className="app-container">
          <aside className="sidebar left-sidebar">
            <TeamConfig
              teamSize={teamSize}
              onTeamSizeChange={handleTeamSizeChange}
              team1Formation={team1Formation}
              team2Formation={team2Formation}
              onTeam1FormationChange={setTeam1Formation}
              onTeam2FormationChange={setTeam2Formation}
              onApplyFormation={handleApplyFormation}
              team1PlayerCount={players.filter(p => p.team === 'team1').length}
              team2PlayerCount={players.filter(p => p.team === 'team2').length}
            />
            <DownloadButtons
              teamSize={teamSize}
              team1Formation={team1Formation}
              team2Formation={team2Formation}
            />
            <div className="stats-panel">
              <h3>Match Stats</h3>
              <div className="stat-item">
                <span>Team 1 on Field:</span>
                <span className="stat-value">{team1PlayersOnField.length}</span>
              </div>
              <div className="stat-item">
                <span>Team 2 on Field:</span>
                <span className="stat-value">{team2PlayersOnField.length}</span>
              </div>
              <div className="stat-item">
                <span>Total Players:</span>
                <span className="stat-value">{players.length}</span>
              </div>
            </div>
          </aside>

          <main className="main-content">
            <FootballField
              team1Players={team1PlayersOnField}
              team2Players={team2PlayersOnField}
              onDropPlayer={handleDropPlayer}
              onRemovePlayer={handleRemovePlayer}
              onEditRole={handleEditRole}
              teamSize={teamSize}
            />
          </main>

          <aside className="sidebar right-sidebar">
            <PlayerPanel
              players={players}
              onAddPlayer={handleAddPlayer}
              onEditPlayer={handleEditPlayer}
              onDeletePlayer={handleDeletePlayer}
              onChangeTeam={handleChangeTeam}
              team1PlayersOnField={team1PlayersOnField}
              team2PlayersOnField={team2PlayersOnField}
            />
          </aside>
        </div>
      </div>
    </DndProvider>
  );
}

export default App;
