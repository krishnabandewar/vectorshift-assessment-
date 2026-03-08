from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Pipeline(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]


def check_is_dag(nodes: List[Dict], edges: List[Dict]) -> bool:
    """
    Check if the given set of nodes and edges forms a Directed Acyclic Graph (DAG).
    Uses DFS-based cycle detection with three-color marking:
      0 = unvisited (white)
      1 = currently in DFS stack (gray)
      2 = fully processed (black)
    Returns True if no cycle is found (i.e., is a DAG).
    """
    # Build adjacency list from edges
    graph: Dict[str, List[str]] = {node["id"]: [] for node in nodes}

    for edge in edges:
        source = edge.get("source")
        target = edge.get("target")
        if source in graph and target is not None:
            graph[source].append(target)

    # 0=unvisited, 1=in-stack, 2=done
    state: Dict[str, int] = {node_id: 0 for node_id in graph}

    def has_cycle(node_id: str) -> bool:
        if node_id not in state:
            return False
        if state[node_id] == 1:
            return True   # back-edge → cycle
        if state[node_id] == 2:
            return False  # already fully explored

        state[node_id] = 1
        for neighbor in graph.get(node_id, []):
            if has_cycle(neighbor):
                return True
        state[node_id] = 2
        return False

    for node_id in graph:
        if state[node_id] == 0:
            if has_cycle(node_id):
                return False

    return True


@app.get("/")
def read_root():
    return {"Ping": "Pong"}


@app.post("/pipelines/parse")
def parse_pipeline(pipeline: Pipeline):
    nodes = pipeline.nodes
    edges = pipeline.edges

    num_nodes = len(nodes)
    num_edges = len(edges)
    dag = check_is_dag(nodes, edges)

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": dag,
    }
