export const normalizeStatus = (s) => {
  if (typeof s !== 'string') return s;
  return s.trim().toLowerCase().replace(/[-\s]+/g, '_');
};

export const formatStatus = (s) => {
  if (!s) return '';
  const normalized = normalizeStatus(s);
  return normalized.split('_').map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
};

export const getStatusColor = (status) => {
  const s = normalizeStatus(status);
  const colors = {
    pending: '#ff9800',
    in_progress: '#2196F3',
    resolved: '#4CAF50',
    closed: '#9e9e9e',
    new: '#ff9800',
    reviewed: '#2196F3',
    responded: '#4CAF50'
  };
  return colors[s] || '#666';
};
