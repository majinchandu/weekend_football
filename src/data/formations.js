// Formation presets for different team sizes
// Positions are in percentage (x: 0-100, y: 0-100) relative to half pitch
//
// IMPORTANT: Formation names follow standard football notation where the GOALKEEPER is NOT counted
// Example: "4-4-2" = 1 GK + 4 DF + 4 MF + 2 FW = 11 total players
// The (GK-DF-MF-FW) suffix shows what each number represents including the goalkeeper

export const formations = {
  '5v5': {
    '2-2': {
      name: '2-2 (1 GK + 2 DF + 2 MF = 5)',
      positions: [
        { x: 50, y: 85, role: 'GK' },  // Goalkeeper
        { x: 30, y: 70, role: 'DF' },  // Left Defender
        { x: 70, y: 70, role: 'DF' },  // Right Defender
        { x: 30, y: 40, role: 'MF' },  // Left Midfielder
        { x: 70, y: 40, role: 'MF' },  // Right Midfielder
      ]
    },
    '1-2-1': {
      name: '1-2-1 (1 GK + 1 DF + 2 MF + 1 FW = 5)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 50, y: 70, role: 'DF' },
        { x: 30, y: 50, role: 'MF' },
        { x: 70, y: 50, role: 'MF' },
        { x: 50, y: 25, role: 'FW' },
      ]
    },
    '1-1-2': {
      name: '1-1-2 (1 GK + 1 DF + 1 MF + 2 FW = 5)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 50, y: 70, role: 'DF' },
        { x: 50, y: 50, role: 'MF' },
        { x: 35, y: 25, role: 'FW' },
        { x: 65, y: 25, role: 'FW' },
      ]
    }
  },
  '6v6': {
    '2-2-1': {
      name: '2-2-1 (1 GK + 2 DF + 2 MF + 1 FW = 6)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 30, y: 70, role: 'DF' },
        { x: 70, y: 70, role: 'DF' },
        { x: 30, y: 45, role: 'MF' },
        { x: 70, y: 45, role: 'MF' },
        { x: 50, y: 20, role: 'FW' },
      ]
    },
    '2-1-2': {
      name: '2-1-2 (1 GK + 2 DF + 1 MF + 2 FW = 6)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 30, y: 70, role: 'DF' },
        { x: 70, y: 70, role: 'DF' },
        { x: 50, y: 50, role: 'MF' },
        { x: 35, y: 25, role: 'FW' },
        { x: 65, y: 25, role: 'FW' },
      ]
    },
    '1-2-2': {
      name: '1-2-2 (1 GK + 1 DF + 2 MF + 2 FW = 6)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 50, y: 70, role: 'DF' },
        { x: 30, y: 50, role: 'MF' },
        { x: 70, y: 50, role: 'MF' },
        { x: 35, y: 25, role: 'FW' },
        { x: 65, y: 25, role: 'FW' },
      ]
    }
  },
  '7v7': {
    '3-2-1': {
      name: '3-2-1 (1 GK + 3 DF + 2 MF + 1 FW = 7)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 25, y: 70, role: 'DF' },
        { x: 50, y: 70, role: 'DF' },
        { x: 75, y: 70, role: 'DF' },
        { x: 35, y: 45, role: 'MF' },
        { x: 65, y: 45, role: 'MF' },
        { x: 50, y: 20, role: 'FW' },
      ]
    },
    '2-3-1': {
      name: '2-3-1 (1 GK + 2 DF + 3 MF + 1 FW = 7)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 30, y: 70, role: 'DF' },
        { x: 70, y: 70, role: 'DF' },
        { x: 25, y: 45, role: 'MF' },
        { x: 50, y: 45, role: 'MF' },
        { x: 75, y: 45, role: 'MF' },
        { x: 50, y: 20, role: 'FW' },
      ]
    },
    '2-2-2': {
      name: '2-2-2 (1 GK + 2 DF + 2 MF + 2 FW = 7)',
      
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 30, y: 70, role: 'DF' },
        { x: 70, y: 70, role: 'DF' },
        { x: 35, y: 50, role: 'MF' },
        { x: 65, y: 50, role: 'MF' },
        { x: 35, y: 25, role: 'FW' },
        { x: 65, y: 25, role: 'FW' },
      ]
    }
  },
  '8v8': {
    '3-3-1': {
      name: '3-3-1 (1 GK + 3 DF + 3 MF + 1 FW = 8)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 25, y: 70, role: 'DF' },
        { x: 50, y: 70, role: 'DF' },
        { x: 75, y: 70, role: 'DF' },
        { x: 25, y: 45, role: 'MF' },
        { x: 50, y: 45, role: 'MF' },
        { x: 75, y: 45, role: 'MF' },
        { x: 50, y: 20, role: 'FW' },
      ]
    },
    '3-2-2': {
      name: '3-2-2 (1 GK + 3 DF + 2 MF + 2 FW = 8)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 25, y: 70, role: 'DF' },
        { x: 50, y: 70, role: 'DF' },
        { x: 75, y: 70, role: 'DF' },
        { x: 35, y: 50, role: 'MF' },
        { x: 65, y: 50, role: 'MF' },
        { x: 35, y: 25, role: 'FW' },
        { x: 65, y: 25, role: 'FW' },
      ]
    },
    '2-3-2': {
      name: '2-3-2 (1 GK + 2 DF + 3 MF + 2 FW = 8)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 30, y: 70, role: 'DF' },
        { x: 70, y: 70, role: 'DF' },
        { x: 25, y: 50, role: 'MF' },
        { x: 50, y: 50, role: 'MF' },
        { x: 75, y: 50, role: 'MF' },
        { x: 35, y: 25, role: 'FW' },
        { x: 65, y: 25, role: 'FW' },
      ]
    }
  },
  '9v9': {
    '3-3-2': {
      name: '3-3-2 (1 GK + 3 DF + 3 MF + 2 FW = 9)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 25, y: 70, role: 'DF' },
        { x: 50, y: 70, role: 'DF' },
        { x: 75, y: 70, role: 'DF' },
        { x: 25, y: 45, role: 'MF' },
        { x: 50, y: 45, role: 'MF' },
        { x: 75, y: 45, role: 'MF' },
        { x: 35, y: 20, role: 'FW' },
        { x: 65, y: 20, role: 'FW' },
      ]
    },
    '3-2-3': {
      name: '3-2-3 (1 GK + 3 DF + 2 MF + 3 FW = 9)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 25, y: 70, role: 'DF' },
        { x: 50, y: 70, role: 'DF' },
        { x: 75, y: 70, role: 'DF' },
        { x: 35, y: 50, role: 'MF' },
        { x: 65, y: 50, role: 'MF' },
        { x: 25, y: 25, role: 'FW' },
        { x: 50, y: 25, role: 'FW' },
        { x: 75, y: 25, role: 'FW' },
      ]
    },
    '4-3-1': {
      name: '4-3-1 (1 GK + 4 DF + 3 MF + 1 FW = 9)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 20, y: 70, role: 'DF' },
        { x: 40, y: 70, role: 'DF' },
        { x: 60, y: 70, role: 'DF' },
        { x: 80, y: 70, role: 'DF' },
        { x: 30, y: 45, role: 'MF' },
        { x: 50, y: 45, role: 'MF' },
        { x: 70, y: 45, role: 'MF' },
        { x: 50, y: 20, role: 'FW' },
      ]
    }
  },
  '10v10': {
    '4-3-2': {
      name: '4-3-2 (1 GK + 4 DF + 3 MF + 2 FW = 10)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 20, y: 70, role: 'DF' },
        { x: 40, y: 70, role: 'DF' },
        { x: 60, y: 70, role: 'DF' },
        { x: 80, y: 70, role: 'DF' },
        { x: 30, y: 45, role: 'MF' },
        { x: 50, y: 45, role: 'MF' },
        { x: 70, y: 45, role: 'MF' },
        { x: 35, y: 20, role: 'FW' },
        { x: 65, y: 20, role: 'FW' },
      ]
    },
    '4-4-1': {
      name: '4-4-1 (1 GK + 4 DF + 4 MF + 1 FW = 10)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 20, y: 70, role: 'DF' },
        { x: 40, y: 70, role: 'DF' },
        { x: 60, y: 70, role: 'DF' },
        { x: 80, y: 70, role: 'DF' },
        { x: 20, y: 45, role: 'MF' },
        { x: 40, y: 45, role: 'MF' },
        { x: 60, y: 45, role: 'MF' },
        { x: 80, y: 45, role: 'MF' },
        { x: 50, y: 20, role: 'FW' },
      ]
    },
    '3-4-2': {
      name: '3-4-2 (1 GK + 3 DF + 4 MF + 2 FW = 10)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 25, y: 70, role: 'DF' },
        { x: 50, y: 70, role: 'DF' },
        { x: 75, y: 70, role: 'DF' },
        { x: 20, y: 45, role: 'MF' },
        { x: 40, y: 45, role: 'MF' },
        { x: 60, y: 45, role: 'MF' },
        { x: 80, y: 45, role: 'MF' },
        { x: 35, y: 20, role: 'FW' },
        { x: 65, y: 20, role: 'FW' },
      ]
    }
  },
  '11v11': {
    '4-4-2': {
      name: '4-4-2 (1 GK + 4 DF + 4 MF + 2 FW = 11)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 20, y: 70, role: 'DF' },
        { x: 40, y: 70, role: 'DF' },
        { x: 60, y: 70, role: 'DF' },
        { x: 80, y: 70, role: 'DF' },
        { x: 20, y: 45, role: 'MF' },
        { x: 40, y: 45, role: 'MF' },
        { x: 60, y: 45, role: 'MF' },
        { x: 80, y: 45, role: 'MF' },
        { x: 35, y: 20, role: 'FW' },
        { x: 65, y: 20, role: 'FW' },
      ]
    },
    '4-3-3': {
      name: '4-3-3 (1 GK + 4 DF + 3 MF + 3 FW = 11)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 20, y: 70, role: 'DF' },
        { x: 40, y: 70, role: 'DF' },
        { x: 60, y: 70, role: 'DF' },
        { x: 80, y: 70, role: 'DF' },
        { x: 30, y: 50, role: 'MF' },
        { x: 50, y: 50, role: 'MF' },
        { x: 70, y: 50, role: 'MF' },
        { x: 25, y: 20, role: 'FW' },
        { x: 50, y: 20, role: 'FW' },
        { x: 75, y: 20, role: 'FW' },
      ]
    },
    '3-5-2': {
      name: '3-5-2 (1 GK + 3 DF + 5 MF + 2 FW = 11)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 25, y: 70, role: 'DF' },
        { x: 50, y: 70, role: 'DF' },
        { x: 75, y: 70, role: 'DF' },
        { x: 15, y: 45, role: 'MF' },
        { x: 35, y: 45, role: 'MF' },
        { x: 50, y: 45, role: 'MF' },
        { x: 65, y: 45, role: 'MF' },
        { x: 85, y: 45, role: 'MF' },
        { x: 35, y: 20, role: 'FW' },
        { x: 65, y: 20, role: 'FW' },
      ]
    },
    '4-2-3-1': {
      name: '4-2-3-1 (1 GK + 4 DF + 5 MF + 1 FW = 11)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 20, y: 70, role: 'DF' },
        { x: 40, y: 70, role: 'DF' },
        { x: 60, y: 70, role: 'DF' },
        { x: 80, y: 70, role: 'DF' },
        { x: 35, y: 55, role: 'MF' },
        { x: 65, y: 55, role: 'MF' },
        { x: 25, y: 35, role: 'MF' },
        { x: 50, y: 35, role: 'MF' },
        { x: 75, y: 35, role: 'MF' },
        { x: 50, y: 15, role: 'FW' },
      ]
    },
    '3-4-3': {
      name: '3-4-3 (1 GK + 3 DF + 4 MF + 3 FW = 11)',
      positions: [
        { x: 50, y: 85, role: 'GK' },
        { x: 25, y: 70, role: 'DF' },
        { x: 50, y: 70, role: 'DF' },
        { x: 75, y: 70, role: 'DF' },
        { x: 20, y: 45, role: 'MF' },
        { x: 40, y: 45, role: 'MF' },
        { x: 60, y: 45, role: 'MF' },
        { x: 80, y: 45, role: 'MF' },
        { x: 25, y: 20, role: 'FW' },
        { x: 50, y: 20, role: 'FW' },
        { x: 75, y: 20, role: 'FW' },
      ]
    }
  }
};

export const teamSizes = [
  { value: '5v5', label: '5 vs 5', playersPerTeam: 5 },
  { value: '6v6', label: '6 vs 6', playersPerTeam: 6 },
  { value: '7v7', label: '7 vs 7', playersPerTeam: 7 },
  { value: '8v8', label: '8 vs 8', playersPerTeam: 8 },
  { value: '9v9', label: '9 vs 9', playersPerTeam: 9 },
  { value: '10v10', label: '10 vs 10', playersPerTeam: 10 },
  { value: '11v11', label: '11 vs 11', playersPerTeam: 11 },
];

export const roleColors = {
  'GK': '#FFD700',  // Gold
  'DF': '#4169E1',  // Royal Blue
  'MF': '#32CD32',  // Lime Green
  'FW': '#FF4500',  // Orange Red
  'SUB': '#9370DB', // Medium Purple
};

export const roleNames = {
  'GK': 'Goalkeeper',
  'DF': 'Defender',
  'MF': 'Midfielder',
  'FW': 'Forward',
  'SUB': 'Substitute',
};

