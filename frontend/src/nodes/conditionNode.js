// conditionNode.js — If/Else branching based on a boolean input
import { useState } from 'react';
import { BaseNode, fieldRow, fieldLabel, fieldInput } from './baseNode';

export const ConditionNode = ({ id, data, selected }) => {
    const [condition, setCondition] = useState(data?.condition || 'value === true');

    return (
        <BaseNode
            title="Condition"
            icon="⚡"
            accentColor="#EF4444"
            inputs={[
                { id: `${id}-value`, label: 'value' },
                { id: `${id}-trigger`, label: 'trigger' },
            ]}
            outputs={[
                { id: `${id}-true`, label: 'true ✓' },
                { id: `${id}-false`, label: 'false ✗' },
            ]}
            selected={selected}
            width={240}
        >
            <div style={fieldRow}>
                <label style={fieldLabel}>Condition Expression</label>
                <input
                    style={fieldInput}
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    placeholder="e.g. value > 0"
                    onFocus={(e) => (e.target.style.borderColor = '#EF4444')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                />
            </div>
            <div
                style={{
                    display: 'flex',
                    gap: '6px',
                    marginTop: '2px',
                }}
            >
                <span style={{
                    flex: 1,
                    background: '#06B6D422',
                    border: '1px solid #06B6D444',
                    borderRadius: '4px',
                    color: '#06B6D4',
                    fontSize: '10px',
                    padding: '3px 6px',
                    textAlign: 'center',
                }}>
                    TRUE →
                </span>
                <span style={{
                    flex: 1,
                    background: '#EF444422',
                    border: '1px solid #EF444444',
                    borderRadius: '4px',
                    color: '#EF4444',
                    fontSize: '10px',
                    padding: '3px 6px',
                    textAlign: 'center',
                }}>
                    FALSE →
                </span>
            </div>
        </BaseNode>
    );
};
