import React from 'react';
import { useDrag } from 'react-dnd';
import { FaUser, FaTimes } from 'react-icons/fa';
import '../styles/PlayerCard.css';

const ItemTypes = {
  PLAYER: 'player'
};

const PlayerCard = ({ player, onRemoveFromField, isOnField, showDelete }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemTypes.PLAYER,
    item: () => ({ player }),
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }), [player]);

  const getRoleColor = () => {
    const colors = {
      'GK': '#FFD700',
      'DF': '#4169E1',
      'MF': '#32CD32',
      'FW': '#FF4500',
      'SUB': '#9370DB',
    };
    return colors[player.role] || '#666';
  };

  const getRoleName = () => {
    const names = {
      'GK': 'GK',
      'DF': 'DF',
      'MF': 'MF',
      'FW': 'FW',
      'SUB': 'SUB',
    };
    return names[player.role] || '';
  };

  return (
    <div
      ref={drag}
      className={`player-card ${isDragging ? 'dragging' : ''} ${isOnField ? 'on-field' : ''}`}
      style={{
        opacity: isDragging ? 0.5 : 1,
        cursor: 'move'
      }}
    >
      <div className="player-card-content">
        <div className="player-avatar" style={{ backgroundColor: getRoleColor() }}>
          <FaUser />
        </div>
        <div className="player-info">
          <div className="player-name">{player.name}</div>
          <div className="player-role" style={{ color: getRoleColor() }}>
            {getRoleName()}
          </div>
        </div>
        {isOnField && showDelete && (
          <button 
            className="remove-button"
            onClick={(e) => {
              e.stopPropagation();
              onRemoveFromField(player.id);
            }}
          >
            <FaTimes />
          </button>
        )}
      </div>
    </div>
  );
};

export default PlayerCard;
export { ItemTypes };

