function renderSortingUI() {
    controls.innerHTML = `
        <input id="arr" placeholder="5,3,8,1">
        <select id="algo">
            <option value="bubble">Bubble</option>
            <option value="selection">Selection</option>
            <option value="insertion">Insertion</option>
        </select>
        <button onclick="runSorting()">Run</button>
    `;
}

function runSorting() {
    let arr = parseArray("arr");
    let algo = document.getElementById("algo").value;

    steps = [];
    index = 0;

    if (algo === "bubble") bubble(arr);
    if (algo === "selection") selection(arr);
    if (algo === "insertion") insertion(arr);

    render();
}

/* BUBBLE */
function bubble(a) {
    let comp = 0, sw = 0;

    for (let i = 0; i < a.length; i++) {
        for (let j = 0; j < a.length - 1; j++) {

            comp++;
            pushStep({
                visual: drawBars(a, [j, j + 1]),
                text: "Comparing",
                stats: `Comp:${comp} Swap:${sw}`
            });

            if (a[j] > a[j + 1]) {
                [a[j], a[j + 1]] = [a[j + 1], a[j]];
                sw++;

                pushStep({
                    visual: drawBars(a, [], [j, j + 1]),
                    text: "Swapping",
                    stats: `Comp:${comp} Swap:${sw}`
                });
            }
        }
    }
}

/* SELECTION */
function selection(a) {
    for (let i = 0; i < a.length; i++) {
        let min = i;

        for (let j = i + 1; j < a.length; j++) {
            if (a[j] < a[min]) min = j;
        }

        [a[i], a[min]] = [a[min], a[i]];

        pushStep({
            visual: drawBars(a, [i]),
            text: "Placing minimum"
        });
    }
}

/* INSERTION */
function insertion(a) {
    for (let i = 1; i < a.length; i++) {
        let key = a[i];
        let j = i - 1;

        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;

            pushStep({
                visual: drawBars(a, [j]),
                text: "Shifting"
            });
        }

        a[j + 1] = key;
    }
}