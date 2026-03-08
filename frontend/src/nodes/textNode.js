// textNode.js  ── Part 3 ──────────────────────────────────────────────────────
// • Auto-resizes width/height as the user types
// • Detects {{variableName}} patterns and creates dynamic input handles
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect, useRef, useCallback } from 'react';
import { Handle, Position } from 'reactflow';
import { fieldLabel } from './baseNode';

// Regex that matches {{ validJsIdentifier }}
const VAR_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

const extractVariables = (text) => {
  const vars = [];
  const seen = new Set();
  let match;
  VAR_REGEX.lastIndex = 0; // reset global regex
  while ((match = VAR_REGEX.exec(text)) !== null) {
    const name = match[1];
    if (!seen.has(name)) {
      seen.add(name);
      vars.push(name);
    }
  }
  return vars;
};

// Minimum / maximum dimensions
const MIN_W = 220;
const MIN_H = 90;
const MAX_W = 500;
const ACCENT = '#F59E0B';

export const TextNode = ({ id, data, selected }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const [nodeWidth, setNodeWidth] = useState(MIN_W);
  const textareaRef = useRef(null);
  // Hidden span used to measure rendered text width
  const sizerRef = useRef(null);

  // ── Extract variables whenever text changes ──────────────────────────────
  useEffect(() => {
    setVariables(extractVariables(currText));
  }, [currText]);

  // ── Auto-resize textarea height ──────────────────────────────────────────
  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = `${Math.max(ta.scrollHeight, 60)}px`;
  }, [currText, nodeWidth]);

  // ── Auto-resize node width based on longest line ─────────────────────────
  useEffect(() => {
    const sizer = sizerRef.current;
    if (!sizer) return;
    // measure each line separately and take the max
    const lines = currText.split('\n');
    let maxPx = MIN_W - 28; // subtract padding
    lines.forEach((line) => {
      sizer.textContent = line || 'A';
      maxPx = Math.max(maxPx, sizer.offsetWidth);
    });
    const newW = Math.min(Math.max(maxPx + 28, MIN_W), MAX_W);
    setNodeWidth(newW);
  }, [currText]);

  const handleChange = useCallback((e) => {
    setCurrText(e.target.value);
  }, []);

  const N_VARS = variables.length;

  return (
    <div
      style={{
        width: nodeWidth,
        minHeight: MIN_H,
        background: 'linear-gradient(160deg, #1a1d2e 0%, #141726 100%)',
        border: `1.5px solid ${selected ? ACCENT : ACCENT + '55'}`,
        borderRadius: '12px',
        boxShadow: selected
          ? `0 0 0 2px ${ACCENT}33, 0 12px 40px rgba(0,0,0,0.65)`
          : '0 4px 24px rgba(0,0,0,0.5)',
        fontFamily: 'Inter, -apple-system, sans-serif',
        position: 'relative',
        transition: 'width 0.15s ease, border-color 0.2s ease, box-shadow 0.2s ease',
        overflow: 'visible',
      }}
    >
      {/* ── Header ── */}
      <div
        style={{
          background: `linear-gradient(135deg, ${ACCENT}28 0%, transparent 100%)`,
          borderBottom: `1px solid ${ACCENT}22`,
          borderRadius: '10px 10px 0 0',
          padding: '9px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <span style={{ fontSize: '15px' }}>📝</span>
        <span style={{ color: '#e2e8f0', fontSize: '12px', fontWeight: '600' }}>
          Text
        </span>
      </div>

      {/* ── Body ── */}
      <div style={{ padding: '10px 14px' }}>
        <label style={{ ...fieldLabel, display: 'block', marginBottom: '4px' }}>
          Text
        </label>
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleChange}
          onFocus={(e) => (e.target.style.borderColor = ACCENT)}
          onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
          style={{
            background: '#0d0f1a',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '6px',
            color: '#e2e8f0',
            fontSize: '12px',
            padding: '6px 8px',
            outline: 'none',
            width: '100%',
            boxSizing: 'border-box',
            fontFamily: 'Inter, monospace',
            resize: 'none',
            overflow: 'hidden',
            minHeight: '60px',
            lineHeight: '1.5',
            transition: 'border-color 0.2s',
          }}
        />

        {/* Variable chip list */}
        {variables.length > 0 && (
          <div style={{ marginTop: '8px', display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
            {variables.map((v) => (
              <span
                key={v}
                style={{
                  background: `${ACCENT}22`,
                  border: `1px solid ${ACCENT}55`,
                  borderRadius: '4px',
                  color: ACCENT,
                  fontSize: '10px',
                  padding: '2px 6px',
                  fontFamily: 'monospace',
                }}
              >
                {`{{${v}}}`}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* ── Variable input handles (left side, one per {{var}}) ── */}
      {variables.map((varName, i) => (
        <Handle
          key={varName}
          type="target"
          position={Position.Left}
          id={`${id}-${varName}`}
          style={{
            background: ACCENT,
            border: '2px solid #0d0f1a',
            width: '10px',
            height: '10px',
            top: `${((i + 1) * 100) / (N_VARS + 1)}%`,
          }}
        />
      ))}

      {/* Variable handle labels — appear inside the node near the left edge */}
      {variables.map((varName, i) => (
        <div
          key={`label-${varName}`}
          style={{
            position: 'absolute',
            left: '14px',
            top: `calc(${((i + 1) * 100) / (N_VARS + 1)}% - 7px)`,
            fontSize: '10px',
            color: '#64748b',
            pointerEvents: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          {varName}
        </div>
      ))}

      {/* ── Output handle (right) ── */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{
          background: ACCENT,
          border: '2px solid #0d0f1a',
          width: '10px',
          height: '10px',
        }}
      />

      {/* Hidden text-sizer element for width measurement */}
      <span
        ref={sizerRef}
        aria-hidden
        style={{
          position: 'absolute',
          visibility: 'hidden',
          whiteSpace: 'pre',
          fontSize: '12px',
          fontFamily: 'Inter, monospace',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
};
