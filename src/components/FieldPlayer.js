import React, { useState } from 'react';
import { useDrag } from 'react-dnd';
import { FaTimes, FaEdit } from 'react-icons/fa';
import '../styles/FieldPlayer.css';

const ItemTypes = {
  PLAYER: 'player'
};

const FieldPlayer = ({ player, position, onRemove, onUpdatePosition, team, onEditRole }) => {
  const [isEditing, setIsEditing] = useState(false);
  
  const [{ isDragging }, drag] = useDrag(() => ({
    type: ItemTypes.PLAYER,
    item: () => {
      console.log('🎬 START DRAG - FieldPlayer:', { 
        playerId: player.id, 
        playerName: player.name,
        position 
      });
      return { player, currentPosition: position, fromField: true };
    },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }), [player, position]);

  const getRoleColor = () => {
    const colors = {
      'GK': '#FFD700',
      'DF': '#4169E1',
      'MF': '#32CD32',
      'FW': '#FF4500',
    };
    return colors[player.role] || '#666';
  };

  const handleRoleChange = (newRole) => {
    if (onEditRole) {
      onEditRole(player.id, newRole);
    }
    setIsEditing(false);
  };

  return (
    <div
      ref={drag}
      className={`field-player ${isDragging ? 'dragging' : ''} team-${team}`}
      style={{
        position: 'absolute',
        left: `${position.x}%`,
        top: `${position.y}%`,
        transform: 'translate(-50%, -50%)',
        opacity: isDragging ? 0.5 : 1,
        cursor: 'move',
      }}
    >
      <div className="field-player-circle" style={{ backgroundColor: getRoleColor() }}>
        <div className="player-number">{player.name.substring(0, 2).toUpperCase()}</div>
      </div>
      <div className="field-player-name">{player.name}</div>
      <div className="field-player-role" style={{ color: getRoleColor() }}>
        {player.role}
      </div>
      
      <div className="field-player-actions">
        <button 
          className="action-btn edit-btn"
          onClick={(e) => {
            e.stopPropagation();
            setIsEditing(!isEditing);
          }}
          title="Change Role"
        >
          <FaEdit />
        </button>
        <button 
          className="action-btn remove-btn"
          onClick={(e) => {
            e.stopPropagation();
            onRemove(player.id);
          }}
          title="Remove from field"
        >
          <FaTimes />
        </button>
      </div>

      {isEditing && (
        <div className="role-selector">
          <button onClick={() => handleRoleChange('GK')}>GK</button>
          <button onClick={() => handleRoleChange('DF')}>DF</button>
          <button onClick={() => handleRoleChange('MF')}>MF</button>
          <button onClick={() => handleRoleChange('FW')}>FW</button>
        </div>
      )}
    </div>
  );
};

export default FieldPlayer;
export { ItemTypes };

