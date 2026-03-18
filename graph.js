let graph = {};
let nodesPos = {};

function renderGraphUI() {
    controls.innerHTML = `
        <input id="edge" placeholder="A-B">
        <button onclick="addEdge()">Add Edge</button>
        <br><br>
        <input id="start" placeholder="Start Node">
        <button onclick="runBFS()">BFS</button>
        <button onclick="runDFS()">DFS</button>
    `;
}

function addEdge() {
    let val = document.getElementById("edge").value.split("-");
    let u = val[0], v = val[1];

    if (!graph[u]) graph[u] = [];
    if (!graph[v]) graph[v] = [];

    graph[u].push(v);
    graph[v].push(u);

    generatePositions();
    drawGraph();
}

function generatePositions() {
    let keys = Object.keys(graph);
    let radius = 150;

    keys.forEach((k, i) => {
        let angle = (2 * Math.PI * i) / keys.length;
        nodesPos[k] = {
            x: 300 + radius * Math.cos(angle),
            y: 200 + radius * Math.sin(angle)
        };
    });
}

function drawGraph(active = []) {
    let html = "";

    for (let u in graph) {
        graph[u].forEach(v => {
            let x1 = nodesPos[u].x;
            let y1 = nodesPos[u].y;
            let x2 = nodesPos[v].x;
            let y2 = nodesPos[v].y;

            let dx = x2 - x1;
            let dy = y2 - y1;
            let len = Math.sqrt(dx * dx + dy * dy);
            let angle = Math.atan2(dy, dx) * 180 / Math.PI;

            html += `<div class="edge" style="
                left:${x1}px; top:${y1}px;
                width:${len}px;
                transform:rotate(${angle}deg)">
            </div>`;
        });
    }

    for (let n in nodesPos) {
        html += `<div class="node ${active.includes(n) ? "active" : ""}"
            style="left:${nodesPos[n].x}px; top:${nodesPos[n].y}px">
            ${n}
        </div>`;
    }

    return html;
}

/* BFS */
function runBFS() {
    let start = document.getElementById("start").value;
    let visited = new Set();
    let q = [start];

    steps = [];
    index = 0;

    while (q.length) {
        let node = q.shift();
        if (visited.has(node)) continue;

        visited.add(node);

        steps.push({
            visual: drawGraph([node]),
            text: `Visited ${node}`
        });

        graph[node].forEach(nei => {
            if (!visited.has(nei)) q.push(nei);
        });
    }

    render();
}

/* DFS */
function runDFS() {
    let start = document.getElementById("start").value;
    let visited = new Set();

    steps = [];
    index = 0;

    function dfs(n) {
        if (visited.has(n)) return;
        visited.add(n);

        steps.push({
            visual: drawGraph([n]),
            text: `Visited ${n}`
        });

        graph[n].forEach(dfs);
    }

    dfs(start);
    render();
}