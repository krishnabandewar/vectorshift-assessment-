// mathNode.js — Performs arithmetic / mathematical operations
import { useState } from 'react';
import { BaseNode, fieldRow, fieldLabel, fieldSelect } from './baseNode';

export const MathNode = ({ id, data, selected }) => {
    const [operation, setOperation] = useState(data?.operation || 'add');

    const opMap = {
        add: 'A + B',
        subtract: 'A − B',
        multiply: 'A × B',
        divide: 'A ÷ B',
        mod: 'A mod B',
        power: 'A ^ B',
        abs: '|A|',
        round: 'round(A)',
    };

    return (
        <BaseNode
            title="Math"
            icon="➗"
            accentColor="#84CC16"
            inputs={[
                { id: `${id}-a`, label: 'A' },
                { id: `${id}-b`, label: 'B' },
            ]}
            outputs={[{ id: `${id}-result`, label: 'result' }]}
            selected={selected}
            width={210}
        >
            <div style={fieldRow}>
                <label style={fieldLabel}>Operation</label>
                <select
                    style={fieldSelect}
                    value={operation}
                    onChange={(e) => setOperation(e.target.value)}
                >
                    <option value="add">Add (A + B)</option>
                    <option value="subtract">Subtract (A − B)</option>
                    <option value="multiply">Multiply (A × B)</option>
                    <option value="divide">Divide (A ÷ B)</option>
                    <option value="mod">Modulo (A mod B)</option>
                    <option value="power">Power (A ^ B)</option>
                    <option value="abs">Absolute |A|</option>
                    <option value="round">Round (A)</option>
                </select>
            </div>
            <div
                style={{
                    background: '#0d0f1a',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '6px',
                    padding: '6px 10px',
                    textAlign: 'center',
                    color: '#84CC16',
                    fontFamily: 'monospace',
                    fontSize: '14px',
                    fontWeight: '700',
                    letterSpacing: '1px',
                }}
            >
                {opMap[operation]}
            </div>
        </BaseNode>
    );
};
