// draggableNode.js
export const DraggableNode = ({ type, label, icon, color = '#6C63FF' }) => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData(
      'application/reactflow',
      JSON.stringify({ nodeType })
    );
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className={type}
      onDragStart={(e) => onDragStart(e, type)}
      onDragEnd={(e) => (e.target.style.opacity = '1')}
      draggable
      style={{
        cursor: 'grab',
        userSelect: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '6px 12px',
        borderRadius: '8px',
        background: `${color}18`,
        border: `1px solid ${color}44`,
        transition: 'background 0.15s, transform 0.1s, box-shadow 0.15s',
        fontFamily: 'Inter, sans-serif',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = `${color}30`;
        e.currentTarget.style.boxShadow = `0 0 12px ${color}33`;
        e.currentTarget.style.transform = 'translateY(-1px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = `${color}18`;
        e.currentTarget.style.boxShadow = '';
        e.currentTarget.style.transform = '';
      }}
    >
      <span style={{ fontSize: '14px', lineHeight: 1 }}>{icon}</span>
      <span style={{ color: '#e2e8f0', fontSize: '12px', fontWeight: '500', whiteSpace: 'nowrap' }}>
        {label}
      </span>
    </div>
  );
};