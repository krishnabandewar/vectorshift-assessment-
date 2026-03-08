# ⚡ VectorShift Pipeline Builder

> A visually rich, node-based AI pipeline editor built with **React + ReactFlow** on the frontend and **FastAPI + Python** on the backend. Implements drag-and-drop workflow composition, dynamic node logic, and real-time DAG validation.

---

## 📸 Preview

| Empty Canvas | Nodes Connected | Submit Result |
|:---:|:---:|:---:|
| Drag nodes from the toolbar to start | Connect handles to build a pipeline | Click Submit to validate the DAG |

---

## 🗂 Project Structure

```
frontend_technical_assessment/
├── frontend/                         # React application
│   ├── public/
│   └── src/
│       ├── nodes/
│       │   ├── baseNode.js           # ⭐ Core node abstraction (Part 1)
│       │   ├── inputNode.js          # Input node
│       │   ├── outputNode.js         # Output node
│       │   ├── llmNode.js            # LLM node
│       │   ├── textNode.js           # Text node w/ dynamic logic (Part 3)
│       │   ├── filterNode.js         # ✨ New — Filter node
│       │   ├── apiNode.js            # ✨ New — API Request node
│       │   ├── mathNode.js           # ✨ New — Math node
│       │   ├── mergerNode.js         # ✨ New — Merger node
│       │   └── conditionNode.js      # ✨ New — Condition node
│       ├── App.js                    # Root layout
│       ├── ui.js                     # ReactFlow canvas & drop logic
│       ├── toolbar.js                # Draggable node palette
│       ├── draggableNode.js          # Pill-style drag source component
│       ├── submit.js                 # Submit button + Result modal (Part 4)
│       ├── store.js                  # Zustand global state
│       └── index.css                 # Global styles & ReactFlow overrides
└── backend/
    └── main.py                       # FastAPI server + DAG detection (Part 4)
```

---

## 🧩 Part 1 — Node Abstraction

### The Problem
The original codebase had 4 node files with significant code duplication — each node manually declared its own wrapper `<div>`, inline styles, handle positioning, and layout. Adding a new node meant copying ~80 lines and modifying them, which:
- Made global style changes painful (update N files)
- Led to visual inconsistencies between nodes
- Made new node creation slow and error-prone

### The Solution — `baseNode.js`
A single, composable `BaseNode` component that every node delegates to:

```jsx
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
  {/* custom fields go here */}
</BaseNode>
```

**What BaseNode handles automatically:**
| Feature | Implementation |
|---------|---------------|
| Dark card container | Gradient background with accent border |
| Header | Gradient strip with icon + title |
| Handle positioning | Evenly distributed: `top = (i+1)*100/(n+1)%` |
| Handle legend | Input/output labels rendered inside the node |
| Selection glow | `selected` prop drives border + box-shadow |
| Shared field styles | `fieldRow`, `fieldLabel`, `fieldInput`, `fieldSelect` exported for all nodes |

### Five New Nodes

| Node | Icon | Accent Colour | Inputs | Outputs | Purpose |
|------|------|--------------|--------|---------|---------|
| **Filter** | 🔍 | Cyan `#06B6D4` | data | pass, fail | Conditional row-level filtering |
| **API Request** | 🌐 | Orange `#F97316` | body, trigger | response, error | HTTP GET/POST/PUT/DELETE calls |
| **Math** | ➗ | Lime `#84CC16` | A, B | result | Arithmetic ops with live formula preview |
| **Merger** | 🔀 | Pink `#EC4899` | input1/2/3 | merged | Concatenate / JSON-array / sum / first |
| **Condition** | ⚡ | Red `#EF4444` | value, trigger | true ✓, false ✗ | Boolean branching |

---

## 🎨 Part 2 — Styling

### Design System

```
Background   →  #0a0b14   (deep navy black)
Surface      →  #1a1d2e   (node card background)
Border       →  rgba(255,255,255,0.06)
Primary      →  #6C63FF   (purple — edges, submit button)
Text         →  #e2e8f0   (primary)  /  #64748b (muted)
Font         →  Inter (Google Fonts, 400/500/600/700)
```

### Key UI Decisions
- **Per-node accent colours** — each of the 9 node types has its own colour used consistently for header gradient, handles, border, hover glow, and toolbar pill
- **Toolbar pills** — colour-matched with hover animations (`translateY(-1px)` + glow)
- **Canvas** — dot-grid background, animated purple edges (`stroke-dasharray`), custom Controls and MiniMap
- **Empty state** — hexagon icon + hint text when canvas has no nodes
- **Status bar** — live node/edge count in the submit footer

---

## 📝 Part 3 — Text Node Logic

### Auto-Resize (Width & Height)

**Height** — uses `textarea.scrollHeight` to grow the textarea as content is added:
```js
textareaRef.current.style.height = 'auto';
textareaRef.current.style.height = `${textarea.scrollHeight}px`;
```

**Width** — a hidden `<span>` (same font/size as the textarea) measures the rendered pixel width of each line. The node width updates reactively between `MIN_W=220px` and `MAX_W=500px`:
```js
lines.forEach(line => {
  sizer.textContent = line;
  maxPx = Math.max(maxPx, sizer.offsetWidth);
});
setNodeWidth(Math.min(Math.max(maxPx + 28, MIN_W), MAX_W));
```
Both resize effects fire via `useEffect` on every text change — no debounce needed since the operations are synchronous DOM reads.

### Dynamic `{{variable}}` Handles

```js
const VAR_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
```

- Matches valid JavaScript identifiers surrounded by `{{ }}`
- De-duplicates: each unique variable name produces exactly one Handle
- Handles are real ReactFlow `<Handle type="target">` components — they participate in edge connection and serialisation
- Position: `top = (i+1)*100/(n+1)%` — evenly spaced on the left side
- Variable chips are shown inside the node body for at-a-glance reference

**Example:** typing `{{name}} scored {{score}} on {{date}}` instantly creates 3 input handles labelled `name`, `score`, `date`.

---

## 🔌 Part 4 — Backend Integration

### API Contract

```
POST /pipelines/parse
Content-Type: application/json

{
  "nodes": [ { "id": "customInput-1", ... }, ... ],
  "edges": [ { "source": "customInput-1", "target": "llm-1", ... }, ... ]
}

→ 200 OK
{
  "num_nodes": 4,
  "num_edges": 3,
  "is_dag": true
}
```

### DAG Detection Algorithm

The backend uses **iterative DFS with 3-colour marking** — the standard textbook approach for cycle detection in directed graphs:

```python
# States: 0 = unvisited, 1 = in current DFS stack, 2 = fully explored
def has_cycle(node_id):
    if state[node_id] == 1:   return True   # back-edge → cycle
    if state[node_id] == 2:   return False  # already safe
    state[node_id] = 1
    for neighbor in graph[node_id]:
        if has_cycle(neighbor): return True
    state[node_id] = 2
    return False
```

**Time complexity:** O(V + E) — linear in nodes and edges.  
**Why this over Kahn's algorithm?** Single-pass, no auxiliary queue, identical complexity, simpler implementation for this scale.

### CORS

`CORSMiddleware` is configured to allow `http://localhost:3000` — no proxy setup required.

### Frontend Modal

Instead of a bare `window.alert()`, the submit handler shows a custom layered modal:
- **Stat cards** — `num_nodes` (blue) and `num_edges` (purple)
- **DAG badge** — green ✅ *Valid DAG* or red ❌ *Not a DAG*, with a human-readable explanation
- **Error state** — shown if the backend is unreachable, with the exact HTTP error
- **Backdrop click** dismisses the modal
- **Loading state** — spinner animation replaces the button label during the fetch

---

## 🚀 Getting Started

### Prerequisites

| Tool | Version |
|------|---------|
| Node.js | ≥ 16 |
| npm | ≥ 8 |
| Python | ≥ 3.9 |
| pip | latest |

### 1. Install dependencies

```bash
# Backend
cd backend
pip install fastapi uvicorn

# Frontend
cd ../frontend
npm install
```

### 2. Run the backend

```bash
cd backend
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
# → API available at http://localhost:8000
# → Swagger docs at http://localhost:8000/docs
```

### 3. Run the frontend

```bash
cd frontend
npm start
# → App available at http://localhost:3000
```

> ⚠️ **Both servers must be running simultaneously.** The frontend directly calls `http://localhost:8000/pipelines/parse` on submit.

---

## 🧪 Usage Walkthrough

### Building a Basic Pipeline

```
1. Drag:  Input → Text → LLM → Output  (from toolbar to canvas)
2. Connect output handles (right) to input handles (left) in order
3. Click ▶ Submit Pipeline
   Result: { num_nodes: 4, num_edges: 3, is_dag: true ✅ }
```

### Testing the Text Node Variable System

```
1. Drag a Text node onto the canvas
2. Type: "Summarize the following as {{style}}: {{content}}"
3. Two new handles appear on the left: [style] and [content]
4. Drag Input nodes and connect them to each variable handle
```

### Testing DAG Detection (Cycle)

```
1. Drag two LLM nodes (A and B)
2. Connect A → B  and  B → A  (forms a cycle)
3. Click Submit
   Result: { is_dag: false ❌ }  ← backend correctly detects the cycle
```

---

## 🏗 Architecture Overview

```
┌──────────────────────────────────────────────────────────┐
│                    Browser (React)                       │
│                                                          │
│  ┌───────────┐   drag   ┌─────────────────────────────┐ │
│  │  Toolbar  │ ───────► │     ReactFlow Canvas (ui.js) │ │
│  │  (9 pills)│          │   nodes[] + edges[]          │ │
│  └───────────┘          └──────────────┬────────────────┘ │
│                                        │ Zustand store    │
│  ┌─────────────────────────────────────▼──────────────┐  │
│  │              submit.js                              │  │
│  │  POST /pipelines/parse  →  ResultModal              │  │
│  └─────────────────────────────────────────────────────┘  │
└─────────────────────────────┬────────────────────────────┘
                              │ HTTP JSON
                              ▼
┌─────────────────────────────────────────────────────────┐
│                  FastAPI Backend (main.py)               │
│                                                         │
│  POST /pipelines/parse                                  │
│  ├── count nodes & edges                                │
│  └── DFS cycle detection → is_dag: bool                 │
│                                                         │
│  Returns: { num_nodes, num_edges, is_dag }              │
└─────────────────────────────────────────────────────────┘
```

---

## 📦 Key Dependencies

### Frontend
| Package | Version | Purpose |
|---------|---------|---------|
| `react` | 18.2 | UI framework |
| `reactflow` | 11.8 | Node-graph canvas, handles, edges |
| `zustand` | (via reactflow) | Global node/edge state |

### Backend
| Package | Purpose |
|---------|---------|
| `fastapi` | REST API framework |
| `uvicorn` | ASGI server |
| `pydantic` | Request body validation |

---

## 📄 License

This project was completed as part of the VectorShift Frontend Technical Assessment. All implementation was done independently.
