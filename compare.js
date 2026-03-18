function renderCompareUI() {
    controls.innerHTML = `
        <input id="arr">
        <button onclick="compareAlgo()">Compare</button>
    `;
}

function compareAlgo() {
    let arr = parseArray("arr");

    let t1 = performance.now();
    bubble([...arr]);
    let t2 = performance.now();

    steps = [{
        text: `Bubble Time: ${(t2 - t1).toFixed(2)} ms`
    }];

    index = 0;
    render();
}