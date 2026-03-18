let steps = [];
let index = 0;
let timer = null;

const visualArea = document.getElementById("visualArea");
const explanation = document.getElementById("explanation");
const controls = document.getElementById("controls");
const stats = document.getElementById("stats");

/* CORE RENDER */
function render() {
    if (!steps.length) return;

    let s = steps[index];
    visualArea.innerHTML = s.visual || "";
    explanation.innerText = s.text || "";
    stats.innerText = s.stats || "";
}

/* PLAYER */
function nextStep() {
    if (index < steps.length - 1) {
        index++;
        render();
    }
}

function prevStep() {
    if (index > 0) {
        index--;
        render();
    }
}

function play() {
    let speed = document.getElementById("speed").value;

    timer = setInterval(() => {
        if (index < steps.length - 1) {
            index++;
            render();
        }
    }, speed);
}

function pause() {
    clearInterval(timer);
}

/* MODULE LOADER (ONLY HERE) */
function loadModule(name) {

    steps = [];
    index = 0;
    visualArea.innerHTML = "";
    explanation.innerText = "";

    if (name === "sorting") renderSortingUI();
    if (name === "stack") renderStackUI();
    if (name === "linkedlist") renderLLUI();
    if (name === "searching") renderSearchUI();
    if (name === "compare") renderCompareUI();
    if (name === "graph") renderGraphUI();
    if (name === "tree") renderTreeUI();
}
