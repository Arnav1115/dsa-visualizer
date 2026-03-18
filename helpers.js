function drawBars(arr, active = [], swap = []) {
    return arr.map((v, i) => {
        let cls = "bar";

        if (active.includes(i)) cls += " active";
        if (swap.includes(i)) cls += " swap";

        return `<div class="${cls}" style="height:${v * 10}px"></div>`;
    }).join('');
}