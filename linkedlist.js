let ll = [];

function renderLLUI() {
    controls.innerHTML = `
        <input id="val">
        <button onclick="addFront()">Front</button>
        <button onclick="addEnd()">End</button>
        <button onclick="deleteNode()">Delete</button>
    `;
}

function addFront() {
    ll.unshift(val.value);
    updateLL("Front Insert");
}

function addEnd() {
    ll.push(val.value);
    updateLL("End Insert");
}

function deleteNode() {
    ll.pop();
    updateLL("Delete");
}

function updateLL(msg) {
    steps = [{
        visual: ll.join(" → "),
        text: msg
    }];
    index = 0;
    render();
}