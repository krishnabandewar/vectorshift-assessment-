// baseNode.js
// ─────────────────────────────────────────────────────────────────────────────
// Reusable base-node abstraction.
//
// Props:
//   title       – display name shown in the header
//   icon        – emoji / character for the header icon
//   accentColor – colour used for the border, handles, and header gradient
//   inputs      – [{id, label, style?}]  →  left-side "target" handles
//   outputs     – [{id, label, style?}]  →  right-side "source" handles
//   width       – node width in px (default 220)
//   selected    – passed automatically by ReactFlow
//   children    – body content (fields, selects, …)
// ─────────────────────────────────────────────────────────────────────────────

import { Handle, Position } from 'reactflow';

// ── Shared field-level styles exported so every node stays consistent ────────
export const fieldRow = {
  display: 'flex',
  flexDirection: 'column',
  gap: '3px',
  marginBottom: '8px',
};

export const fieldLabel = {
  fontSize: '10px',
  fontWeight: '600',
  color: '#64748b',
  textTransform: 'uppercase',
  letterSpacing: '0.6px',
};

export const fieldInput = {
  background: '#0d0f1a',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '6px',
  color: '#e2e8f0',
  fontSize: '12px',
  padding: '5px 8px',
  outline: 'none',
  width: '100%',
  boxSizing: 'border-box',
  fontFamily: 'Inter, -apple-system, sans-serif',
  transition: 'border-color 0.2s',
};

export const fieldSelect = {
  ...fieldInput,
  cursor: 'pointer',
  appearance: 'none',
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%2364748b'/%3E%3C/svg%3E")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 8px center',
  paddingRight: '24px',
};

// ── Base node component ───────────────────────────────────────────────────────
export const BaseNode = ({
  title,
  icon,
  accentColor = '#6C63FF',
  inputs = [],
  outputs = [],
  width = 220,
  selected = false,
  children,
}) => {
  const N_IN  = inputs.length;
  const N_OUT = outputs.length;

  return (
    <div
      style={{
        width,
        background: 'linear-gradient(160deg, #1a1d2e 0%, #141726 100%)',
        border: `1.5px solid ${selected ? accentColor : accentColor + '55'}`,
        borderRadius: '12px',
        boxShadow: selected
          ? `0 0 0 2px ${accentColor}33, 0 12px 40px rgba(0,0,0,0.65)`
          : `0 4px 24px rgba(0,0,0,0.5)`,
        fontFamily: 'Inter, -apple-system, sans-serif',
        position: 'relative',
        transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
        overflow: 'visible',
      }}
    >
      {/* ── Header ── */}
      <div
        style={{
          background: `linear-gradient(135deg, ${accentColor}28 0%, transparent 100%)`,
          borderBottom: `1px solid ${accentColor}22`,
          borderRadius: '10px 10px 0 0',
          padding: '9px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        {icon && (
          <span style={{ fontSize: '15px', lineHeight: 1 }}>{icon}</span>
        )}
        <span
          style={{
            color: '#e2e8f0',
            fontSize: '12px',
            fontWeight: '600',
            letterSpacing: '0.3px',
          }}
        >
          {title}
        </span>
      </div>

      {/* ── Body ── */}
      {children && (
        <div style={{ padding: '10px 14px 4px' }}>{children}</div>
      )}

      {/* ── Handle legend (input / output labels) ── */}
      {(N_IN > 0 || N_OUT > 0) && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '4px 14px 10px',
          }}
        >
          {/* left labels */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {inputs.map((h) => (
              <span
                key={h.id}
                style={{ fontSize: '10px', color: '#475569', textAlign: 'left' }}
              >
                {h.label}
              </span>
            ))}
          </div>
          {/* right labels */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              alignItems: 'flex-end',
            }}
          >
            {outputs.map((h) => (
              <span
                key={h.id}
                style={{ fontSize: '10px', color: '#475569', textAlign: 'right' }}
              >
                {h.label}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* ── Input (target) Handles – left side ── */}
      {inputs.map((h, i) => (
        <Handle
          key={h.id}
          type="target"
          position={Position.Left}
          id={h.id}
          style={{
            background: accentColor,
            border: '2px solid #0d0f1a',
            width: '10px',
            height: '10px',
            top: `${((i + 1) * 100) / (N_IN + 1)}%`,
            ...h.style,
          }}
        />
      ))}

      {/* ── Output (source) Handles – right side ── */}
      {outputs.map((h, i) => (
        <Handle
          key={h.id}
          type="source"
          position={Position.Right}
          id={h.id}
          style={{
            background: accentColor,
            border: '2px solid #0d0f1a',
            width: '10px',
            height: '10px',
            top: `${((i + 1) * 100) / (N_OUT + 1)}%`,
            ...h.style,
          }}
        />
      ))}
    </div>
  );
};
