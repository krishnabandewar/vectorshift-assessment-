// apiNode.js — Makes an HTTP API request
import { useState } from 'react';
import { BaseNode, fieldRow, fieldLabel, fieldInput, fieldSelect } from './baseNode';

export const ApiNode = ({ id, data, selected }) => {
    const [method, setMethod] = useState(data?.method || 'GET');
    const [url, setUrl] = useState(data?.url || '');
    const [headers, setHeaders] = useState(data?.headers || '');

    return (
        <BaseNode
            title="API Request"
            icon="🌐"
            accentColor="#F97316"
            inputs={[
                { id: `${id}-body`, label: 'body' },
                { id: `${id}-trigger`, label: 'trigger' },
            ]}
            outputs={[
                { id: `${id}-response`, label: 'response' },
                { id: `${id}-error`, label: 'error' },
            ]}
            selected={selected}
            width={260}
        >
            <div style={{ display: 'flex', gap: '6px', marginBottom: '8px' }}>
                <div style={{ ...fieldRow, width: '70px', marginBottom: 0 }}>
                    <label style={fieldLabel}>Method</label>
                    <select style={fieldSelect} value={method} onChange={(e) => setMethod(e.target.value)}>
                        <option>GET</option>
                        <option>POST</option>
                        <option>PUT</option>
                        <option>DELETE</option>
                        <option>PATCH</option>
                    </select>
                </div>
                <div style={{ ...fieldRow, flex: 1, marginBottom: 0 }}>
                    <label style={fieldLabel}>URL</label>
                    <input style={fieldInput} value={url} onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://api.example.com"
                        onFocus={(e) => (e.target.style.borderColor = '#F97316')}
                        onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')} />
                </div>
            </div>
            <div style={fieldRow}>
                <label style={fieldLabel}>Headers (JSON)</label>
                <input style={fieldInput} value={headers} onChange={(e) => setHeaders(e.target.value)}
                    placeholder='{"Authorization": "Bearer ..."}'
                    onFocus={(e) => (e.target.style.borderColor = '#F97316')}
                    onBlur={(e) => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')} />
            </div>
        </BaseNode>
    );
};
