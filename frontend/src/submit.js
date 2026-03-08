// submit.js  ── Part 4 ─────────────────────────────────────────────────────────
// Sends nodes + edges to /pipelines/parse and shows a styled result modal.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const API_URL = 'http://localhost:8000/pipelines/parse';

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
});

// ── Result Modal ────────────────────────────────────────────────────────────
const ResultModal = ({ result, onClose }) => {
    if (!result) return null;

    const { num_nodes, num_edges, is_dag, error } = result;

    return (
        /* Backdrop */
        <div
            onClick={onClose}
            style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(0,0,0,0.7)',
                backdropFilter: 'blur(4px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 9999,
                animation: 'vs-fade-in 0.2s ease',
            }}
        >
            {/* Card */}
            <div
                onClick={(e) => e.stopPropagation()}
                style={{
                    background: 'linear-gradient(160deg, #1a1d2e 0%, #12141f 100%)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '16px',
                    padding: '28px 32px',
                    width: '360px',
                    boxShadow: '0 24px 64px rgba(0,0,0,0.7)',
                    fontFamily: 'Inter, -apple-system, sans-serif',
                    animation: 'vs-slide-up 0.25s ease',
                }}
            >
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
                    <div
                        style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '10px',
                            background: error
                                ? 'linear-gradient(135deg, #EF4444, #DC2626)'
                                : 'linear-gradient(135deg, #6C63FF, #3B82F6)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '18px',
                            marginRight: '12px',
                            flexShrink: 0,
                        }}
                    >
                        {error ? '⚠️' : '📊'}
                    </div>
                    <div>
                        <h2
                            style={{
                                color: '#e2e8f0',
                                fontSize: '16px',
                                fontWeight: '700',
                                margin: 0,
                                letterSpacing: '-0.2px',
                            }}
                        >
                            {error ? 'Error' : 'Pipeline Analysis'}
                        </h2>
                        <p style={{ color: '#64748b', fontSize: '12px', margin: '2px 0 0' }}>
                            {error ? 'Could not reach backend' : 'Results from /pipelines/parse'}
                        </p>
                    </div>
                </div>

                {error ? (
                    <p style={{ color: '#EF4444', fontSize: '13px', margin: 0 }}>{error}</p>
                ) : (
                    <>
                        {/* Stat cards */}
                        <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
                            <StatCard label="Nodes" value={num_nodes} color="#3B82F6" icon="⬡" />
                            <StatCard label="Edges" value={num_edges} color="#8B5CF6" icon="→" />
                        </div>

                        {/* DAG badge */}
                        <div
                            style={{
                                borderRadius: '10px',
                                padding: '12px 16px',
                                background: is_dag ? '#10B98115' : '#EF444415',
                                border: `1px solid ${is_dag ? '#10B98144' : '#EF444444'}`,
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                marginBottom: '6px',
                            }}
                        >
                            <span style={{ fontSize: '22px' }}>{is_dag ? '✅' : '❌'}</span>
                            <div>
                                <p
                                    style={{
                                        color: is_dag ? '#10B981' : '#EF4444',
                                        fontWeight: '700',
                                        fontSize: '14px',
                                        margin: 0,
                                    }}
                                >
                                    {is_dag ? 'Valid DAG' : 'Not a DAG'}
                                </p>
                                <p style={{ color: '#64748b', fontSize: '11px', margin: '2px 0 0' }}>
                                    {is_dag
                                        ? 'Pipeline has no cycles — safe to execute.'
                                        : 'Cycle detected — pipeline cannot be executed.'}
                                </p>
                            </div>
                        </div>
                    </>
                )}

                {/* Close button */}
                <button
                    onClick={onClose}
                    style={{
                        marginTop: '18px',
                        width: '100%',
                        padding: '10px',
                        background: 'linear-gradient(135deg, #6C63FF, #3B82F6)',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#fff',
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: '600',
                        fontSize: '13px',
                        cursor: 'pointer',
                    }}
                >
                    Close
                </button>
            </div>
        </div>
    );
};

const StatCard = ({ label, value, color, icon }) => (
    <div
        style={{
            flex: 1,
            background: `${color}12`,
            border: `1px solid ${color}33`,
            borderRadius: '10px',
            padding: '12px',
            textAlign: 'center',
        }}
    >
        <div style={{ fontSize: '20px', marginBottom: '4px' }}>{icon}</div>
        <div style={{ color, fontSize: '22px', fontWeight: '700', lineHeight: 1 }}>
            {value}
        </div>
        <div style={{ color: '#64748b', fontSize: '11px', marginTop: '4px' }}>{label}</div>
    </div>
);

// ── Submit Button ─────────────────────────────────────────────────────────────
export const SubmitButton = () => {
    const { nodes, edges } = useStore(selector, shallow);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleSubmit = async () => {
        if (loading) return;
        setLoading(true);
        setResult(null);

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nodes, edges }),
            });

            if (!response.ok) {
                throw new Error(`Server responded with ${response.status}`);
            }

            const data = await response.json();
            setResult(data);
        } catch (err) {
            setResult({ error: err.message || 'Failed to connect to backend.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            {/* Inject keyframe animations once */}
            <style>{`
        @keyframes vs-fade-in  { from { opacity:0 } to { opacity:1 } }
        @keyframes vs-slide-up { from { opacity:0; transform:translateY(16px) } to { opacity:1; transform:translateY(0) } }
        @keyframes vs-spin      { to { transform: rotate(360deg) } }
      `}</style>

            <div
                style={{
                    background: 'linear-gradient(180deg, #0d0f1a 0%, #12141f 100%)',
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                    padding: '12px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '12px',
                }}
            >
                <span style={{ color: '#475569', fontSize: '12px', fontFamily: 'Inter, sans-serif' }}>
                    {nodes.length} node{nodes.length !== 1 ? 's' : ''} · {edges.length} edge{edges.length !== 1 ? 's' : ''}
                </span>

                <button
                    id="submit-pipeline-btn"
                    onClick={handleSubmit}
                    disabled={loading}
                    style={{
                        background: loading
                            ? 'rgba(108,99,255,0.4)'
                            : 'linear-gradient(135deg, #6C63FF 0%, #3B82F6 100%)',
                        border: 'none',
                        borderRadius: '8px',
                        color: '#fff',
                        fontFamily: 'Inter, -apple-system, sans-serif',
                        fontWeight: '600',
                        fontSize: '13px',
                        padding: '9px 24px',
                        cursor: loading ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        transition: 'opacity 0.2s, transform 0.15s',
                        boxShadow: '0 4px 16px rgba(108,99,255,0.35)',
                    }}
                    onMouseEnter={(e) => { if (!loading) e.currentTarget.style.transform = 'translateY(-1px)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = ''; }}
                >
                    {loading ? (
                        <>
                            <span
                                style={{
                                    display: 'inline-block',
                                    width: '12px',
                                    height: '12px',
                                    border: '2px solid rgba(255,255,255,0.3)',
                                    borderTopColor: '#fff',
                                    borderRadius: '50%',
                                    animation: 'vs-spin 0.7s linear infinite',
                                }}
                            />
                            Analyzing…
                        </>
                    ) : (
                        <>▶ Submit Pipeline</>
                    )}
                </button>
            </div>

            <ResultModal result={result} onClose={() => setResult(null)} />
        </>
    );
};
