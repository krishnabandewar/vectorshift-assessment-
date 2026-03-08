// outputNode.js
import { useState } from 'react';
import { BaseNode, fieldRow, fieldLabel, fieldInput, fieldSelect } from './baseNode';

export const OutputNode = ({ id, data, selected }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode
      title="Output"
      icon="📤"
      accentColor="#10B981"
      inputs={[{ id: `${id}-value`, label: 'value' }]}
      outputs={[]}
      selected={selected}
    >
      <div style={fieldRow}>
        <label style={fieldLabel}>Name</label>
        <input
          style={fieldInput}
          type="text"
          value={currName}
          onChange={(e) => setCurrName(e.target.value)}
          onFocus={(e) => (e.target.style.borderColor = '#10B981')}
          onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
        />
      </div>
      <div style={fieldRow}>
        <label style={fieldLabel}>Type</label>
        <select
          style={fieldSelect}
          value={outputType}
          onChange={(e) => setOutputType(e.target.value)}
        >
          <option value="Text">Text</option>
          <option value="Image">Image</option>
          <option value="File">File</option>
        </select>
      </div>
    </BaseNode>
  );
};
