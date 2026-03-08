// inputNode.js
import { useState } from 'react';
import { BaseNode, fieldRow, fieldLabel, fieldInput, fieldSelect } from './baseNode';

export const InputNode = ({ id, data, selected }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode
      title="Input"
      icon="📥"
      accentColor="#3B82F6"
      inputs={[]}
      outputs={[{ id: `${id}-value`, label: 'value' }]}
      selected={selected}
    >
      <div style={fieldRow}>
        <label style={fieldLabel}>Name</label>
        <input
          style={fieldInput}
          type="text"
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
          onFocus={(e) => (e.target.style.borderColor = '#3B82F6')}
          onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
        />
      </div>
      <div style={fieldRow}>
        <label style={fieldLabel}>Type</label>
        <select
          style={fieldSelect}
          value={inputType}
          onChange={(e) => setInputType(e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </div>
    </BaseNode>
  );
};
