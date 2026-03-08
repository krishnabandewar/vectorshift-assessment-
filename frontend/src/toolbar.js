// toolbar.js
import { DraggableNode } from './draggableNode';

const NODES = [
    // ── Original nodes ──────────────────────────────────────────
    { type: 'customInput', label: 'Input', icon: '📥', color: '#3B82F6' },
    { type: 'customOutput', label: 'Output', icon: '📤', color: '#10B981' },
    { type: 'llm', label: 'LLM', icon: '🤖', color: '#8B5CF6' },
    { type: 'text', label: 'Text', icon: '📝', color: '#F59E0B' },
    // ── Five new nodes ───────────────────────────────────────────
    { type: 'filter', label: 'Filter', icon: '🔍', color: '#06B6D4' },
    { type: 'api', label: 'API', icon: '🌐', color: '#F97316' },
    { type: 'math', label: 'Math', icon: '➗', color: '#84CC16' },
    { type: 'merger', label: 'Merger', icon: '🔀', color: '#EC4899' },
    { type: 'condition', label: 'Condition', icon: '⚡', color: '#EF4444' },
];

export const PipelineToolbar = () => {
    return (
        <div
            style={{
                background: 'linear-gradient(180deg, #12141f 0%, #0d0f1a 100%)',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
                padding: '12px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                flexWrap: 'wrap',
            }}
        >
            {/* Logo / Brand */}
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    marginRight: '8px',
                }}
            >
                <div
                    style={{
                        width: '28px',
                        height: '28px',
                        background: 'linear-gradient(135deg, #6C63FF, #3B82F6)',
                        borderRadius: '7px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '14px',
                    }}
                >
                    ⚡
                </div>
                <span
                    style={{
                        color: '#e2e8f0',
                        fontWeight: '700',
                        fontSize: '15px',
                        fontFamily: 'Inter, sans-serif',
                        letterSpacing: '-0.3px',
                        whiteSpace: 'nowrap',
                    }}
                >
                    VectorShift
                </span>
            </div>

            <div
                style={{
                    width: '1px',
                    height: '32px',
                    background: 'rgba(255,255,255,0.08)',
                    marginRight: '4px',
                }}
            />

            <span
                style={{
                    color: '#475569',
                    fontSize: '11px',
                    fontWeight: '600',
                    textTransform: 'uppercase',
                    letterSpacing: '0.8px',
                    whiteSpace: 'nowrap',
                    fontFamily: 'Inter, sans-serif',
                }}
            >
                Nodes
            </span>

            {/* Draggable node pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {NODES.map(({ type, label, icon, color }) => (
                    <DraggableNode
                        key={type}
                        type={type}
                        label={label}
                        icon={icon}
                        color={color}
                    />
                ))}
            </div>
        </div>
    );
};
