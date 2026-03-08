// filterNode.js — Filters data by a condition expression
import { useState } from 'react';
import { BaseNode, fieldRow, fieldLabel, fieldInput } from './baseNode';

export const FilterNode = ({ id, data, selected }) => {
    const [field, setField] = useState(data?.field || '');
    const [operator, setOperator] = useState(data?.operator || '==');
    const [value, setValue] = useState(data?.value || '');

    return (
        <BaseNode
            title="Filter"
            icon="🔍"
            accentColor="#06B6D4"
            inputs={[{ id: `${id}-data`, label: 'data' }]}
            outputs={[
                { id: `${id}-pass`, label: 'pass' },
                { id: `${id}-fail`, label: 'fail' },
            ]}
            selected={selected}
            width={230}
        >
            <div style={fieldRow}>
                <label style={fieldLabel}>Field</label>
                <input style={fieldInput} value={field} onChange={(e) => setField(e.target.value)}
                    placeholder="e.g. age"
                    onFocus={(e) => (e.target.style.borderColor = '#06B6D4')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')} />
            </div>
            <div style={fieldRow}>
                <label style={fieldLabel}>Operator</label>
                <select style={fieldInput} value={operator} onChange={(e) => setOperator(e.target.value)}>
                    <option value="==">== (equals)</option>
                    <option value="!=">!= (not equals)</option>
                    <option value=">">&gt; (greater)</option>
                    <option value="<">&lt; (less)</option>
                    <option value=">=">&gt;= (gte)</option>
                    <option value="<=">&lt;= (lte)</option>
                    <option value="contains">contains</option>
                </select>
            </div>
            <div style={fieldRow}>
                <label style={fieldLabel}>Value</label>
                <input style={fieldInput} value={value} onChange={(e) => setValue(e.target.value)}
                    placeholder="e.g. 18"
                    onFocus={(e) => (e.target.style.borderColor = '#06B6D4')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')} />
            </div>
        </BaseNode>
    );
};
