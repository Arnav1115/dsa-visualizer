function renderSearchUI() {
    controls.innerHTML = `
        <input id="arr">
        <input id="target">
        <button onclick="binarySearch()">Search</button>
    `;
}

function binarySearch() {
    let arr = parseArray("arr").sort((a,b)=>a-b);
    let t = Number(document.getElementById("target").value);

    let l = 0, r = arr.length - 1;

    steps = [];

    while (l <= r) {
        let m = Math.floor((l + r) / 2);

        pushStep({
            visual: arr.join(','),
            text: `Checking index ${m}`
        });

        if (arr[m] === t) {
            pushStep({ text: "Found" });
            break;
        }

        if (arr[m] < t) l = m + 1;
        else r = m - 1;
    }

    index = 0;
    render();
}