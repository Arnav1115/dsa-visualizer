let treeArr = [];

function renderTreeUI() {
    controls.innerHTML = `
        <input id="treeInput" placeholder="1,2,3,4,5">
        <button onclick="buildTree()">Build</button>
        <br><br>
        <button onclick="inorder()">Inorder</button>
        <button onclick="preorder()">Preorder</button>
        <button onclick="postorder()">Postorder</button>
    `;
}

function buildTree() {
    treeArr = document.getElementById("treeInput").value.split(",");
    steps = [{
        visual: drawTree(),
        text: "Tree Built"
    }];
    index = 0;
    render();
}

function drawTree(active = []) {
    let html = "";
    let levelGap = 80;

    treeArr.forEach((val, i) => {
        let level = Math.floor(Math.log2(i + 1));
        let pos = i - (2 ** level - 1);

        let x = 400 + pos * (200 / (level + 1));
        let y = 50 + level * levelGap;

        html += `<div class="tree-node ${active.includes(i) ? "active" : ""}"
            style="left:${x}px; top:${y}px">
            ${val}
        </div>`;

        if (i > 0) {
            let parent = Math.floor((i - 1) / 2);

            let px = 400 + ((parent - (2 ** Math.floor(Math.log2(parent + 1)) - 1)) * (200 / (Math.floor(Math.log2(parent + 1)) + 1)));
            let py = 50 + Math.floor(Math.log2(parent + 1)) * levelGap;

            let dx = x - px;
            let dy = y - py;
            let len = Math.sqrt(dx * dx + dy * dy);
            let angle = Math.atan2(dy, dx) * 180 / Math.PI;

            html += `<div class="tree-line"
                style="left:${px}px; top:${py}px;
                width:${len}px;
                transform:rotate(${angle}deg)">
            </div>`;
        }
    });

    return html;
}

/* TRAVERSALS */
function inorder() {
    steps = [];
    index = 0;

    function traverse(i) {
        if (i >= treeArr.length) return;
        traverse(2 * i + 1);

        steps.push({
            visual: drawTree([i]),
            text: `Visit ${treeArr[i]}`
        });

        traverse(2 * i + 2);
    }

    traverse(0);
    render();
}

function preorder() {
    steps = [];
    index = 0;

    function traverse(i) {
        if (i >= treeArr.length) return;

        steps.push({
            visual: drawTree([i]),
            text: `Visit ${treeArr[i]}`
        });

        traverse(2 * i + 1);
        traverse(2 * i + 2);
    }

    traverse(0);
    render();
}

function postorder() {
    steps = [];
    index = 0;

    function traverse(i) {
        if (i >= treeArr.length) return;

        traverse(2 * i + 1);
        traverse(2 * i + 2);

        steps.push({
            visual: drawTree([i]),
            text: `Visit ${treeArr[i]}`
        });
    }

    traverse(0);
    render();
}