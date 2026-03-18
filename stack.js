let stackArr = [];

function renderStackUI() {
    controls.innerHTML = `
        <input id="val">
        <button onclick="pushStack()">Push</button>
        <button onclick="popStack()">Pop</button>
    `;
}

function pushStack() {
    let v = document.getElementById("val").value;
    if (!v) return alert("Enter value");

    stackArr.push(v);
    updateStack("Push");
}

function popStack() {
    if (!stackArr.length) return alert("Empty");

    stackArr.pop();
    updateStack("Pop");
}

function updateStack(msg) {
    steps = [{
        visual: stackArr.map(x => `<div class="box">${x}</div>`).join(''),
        text: msg
    }];
    index = 0;
    render();
}