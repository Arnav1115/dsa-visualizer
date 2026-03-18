function parseArray(inputId) {
    let val = document.getElementById(inputId).value;
    return val.split(',').map(Number).filter(x => !isNaN(x));
}