// llmNode.js
import { BaseNode } from './baseNode';

export const LLMNode = ({ id, data, selected }) => {
  return (
    <BaseNode
      title="LLM"
      icon="🤖"
      accentColor="#8B5CF6"
      inputs={[
        { id: `${id}-system`, label: 'system' },
        { id: `${id}-prompt`, label: 'prompt' },
      ]}
      outputs={[{ id: `${id}-response`, label: 'response' }]}
      selected={selected}
      width={240}
    >
      <p
        style={{
          margin: '0 0 6px',
          fontSize: '11px',
          color: '#64748b',
          lineHeight: 1.5,
        }}
      >
        Large Language Model — connects a system prompt and user prompt to
        produce a response.
      </p>
    </BaseNode>
  );
};
