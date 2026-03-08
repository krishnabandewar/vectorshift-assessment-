// mergerNode.js — Merges / concatenates multiple inputs into one output
import { useState } from 'react';
import { BaseNode, fieldRow, fieldLabel, fieldSelect } from './baseNode';

export const MergerNode = ({ id, data, selected }) => {
    const [strategy, setStrategy] = useState(data?.strategy || 'concat');
    const [separator, setSeparator] = useState(data?.separator || '\n');

    return (
        <BaseNode
            title="Merger"
            icon="🔀"
            accentColor="#EC4899"
            inputs={[
                { id: `${id}-input1`, label: 'input 1' },
                { id: `${id}-input2`, label: 'input 2' },
                { id: `${id}-input3`, label: 'input 3' },
            ]}
            outputs={[{ id: `${id}-merged`, label: 'merged' }]}
            selected={selected}
            width={220}
        >
            <div style={fieldRow}>
                <label style={fieldLabel}>Strategy</label>
                <select style={fieldSelect} value={strategy} onChange={(e) => setStrategy(e.target.value)}>
                    <option value="concat">Concatenate</option>
                    <option value="json_array">JSON Array</option>
                    <option value="sum">Sum (numeric)</option>
                    <option value="first">First non-empty</option>
                </select>
            </div>
            {strategy === 'concat' && (
                <div style={fieldRow}>
                    <label style={fieldLabel}>Separator</label>
                    <select style={fieldSelect} value={separator} onChange={(e) => setSeparator(e.target.value)}>
                        <option value="\n">Newline</option>
                        <option value=", ">Comma</option>
                        <option value=" ">Space</option>
                        <option value="">None</option>
                    </select>
                </div>
            )}
        </BaseNode>
    );
};
