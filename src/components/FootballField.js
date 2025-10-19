import React from 'react';
import { useDrop } from 'react-dnd';
import FieldPlayer from './FieldPlayer';
import '../styles/FootballField.css';

const ItemTypes = {
  PLAYER: 'player'
};

const FootballField = ({ 
  team1Players, 
  team2Players, 
  onDropPlayer, 
  onRemovePlayer,
  onEditRole,
  teamSize 
}) => {
  const [{ isOver: isOverTeam1 }, dropTeam1] = useDrop(() => ({
    accept: ItemTypes.PLAYER,
    drop: (item, monitor) => {
      const offset = monitor.getClientOffset();
      const fieldElement = document.querySelector('.field-half.team1');
      if (fieldElement && offset) {
        const fieldRect = fieldElement.getBoundingClientRect();
        const x = ((offset.x - fieldRect.left) / fieldRect.width) * 100;
        const y = ((offset.y - fieldRect.top) / fieldRect.height) * 100;
        onDropPlayer(item.player, { x, y }, 'team1', item.fromField);
      }
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  const [{ isOver: isOverTeam2 }, dropTeam2] = useDrop(() => ({
    accept: ItemTypes.PLAYER,
    drop: (item, monitor) => {
      const offset = monitor.getClientOffset();
      const fieldElement = document.querySelector('.field-half.team2');
      if (fieldElement && offset) {
        const fieldRect = fieldElement.getBoundingClientRect();
        const x = ((offset.x - fieldRect.left) / fieldRect.width) * 100;
        const y = ((offset.y - fieldRect.top) / fieldRect.height) * 100;
        onDropPlayer(item.player, { x, y }, 'team2', item.fromField);
      }
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  return (
    <div className="football-field">
      <div className="field-container">
        {/* Team 1 Half */}
        <div 
          ref={dropTeam1}
          className={`field-half team1 ${isOverTeam1 ? 'drag-over' : ''}`}
        >
          <div className="team-label team1-label">TEAM 1</div>
          <div className="penalty-box penalty-box-top">
            <div className="goal-box goal-box-top">
              <div className="goal goal-top"></div>
            </div>
          </div>
          {team1Players.map(({ player, position }) => (
            <FieldPlayer
              key={player.id}
              player={player}
              position={position}
              team={1}
              onRemove={onRemovePlayer}
              onEditRole={onEditRole}
            />
          ))}
        </div>

        {/* Center Line */}
        <div className="center-line">
          <div className="center-circle">
            <div className="center-spot"></div>
          </div>
        </div>

        {/* Team 2 Half */}
        <div 
          ref={dropTeam2}
          className={`field-half team2 ${isOverTeam2 ? 'drag-over' : ''}`}
        >
          <div className="team-label team2-label">TEAM 2</div>
          {team2Players.map(({ player, position }) => (
            <FieldPlayer
              key={player.id}
              player={player}
              position={position}
              team={2}
              onRemove={onRemovePlayer}
              onEditRole={onEditRole}
            />
          ))}
          <div className="penalty-box penalty-box-bottom">
            <div className="goal-box goal-box-bottom">
              <div className="goal goal-bottom"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FootballField;

