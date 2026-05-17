let clickCount = 0;
const redList = [];
const blueList = [];
let gameover = false;
const myfunc = (ele) => {
    if (gameover) return;
    if (ele.style.backgroundColor == 'red' || ele.style.backgroundColor == 'blue') return;
    clickCount++;
    if (clickCount % 2 == 0) {
        ele.style.backgroundColor = 'blue';
        blueList.push(ele.dataset.index);
        checkPattern(blueList, false);
    } else {
        ele.style.backgroundColor = 'red';
        redList.push(ele.dataset.index);
        checkPattern(redList, true);
    }
}

const checkPattern = (list, isRed) => {
    if (
        (list.includes('1') && list.includes('2') && list.includes('3'))
        || (list.includes('4') && list.includes('5') && list.includes('6'))
        || (list.includes('7') && list.includes('8') && list.includes('9'))
        || (list.includes('1') && list.includes('4') && list.includes('7'))
        || (list.includes('2') && list.includes('5') && list.includes('8'))
        || (list.includes('3') && list.includes('6') && list.includes('9'))
        || (list.includes('1') && list.includes('5') && list.includes('9'))
        || (list.includes('3') && list.includes('5') && list.includes('7'))
    ) {
        gameover = true;
        if (isRed) {
            result.innerText = "🔴 Red is Winner!";
            result.style.color = "red";
        } else {
            result.innerText = "🔵 Blue is Winner!";
            result.style.color = "blue";
        }
    }
}

const restartGame = () => {

    gameover = false;
    clickCount = 0;
    redList.length = 0;
    blueList.length = 0;
    result.innerText = "";
    result.style.color = "";

    const cells = document.querySelectorAll(".box");

    cells.forEach(cell => {
        cell.style.backgroundColor = "";
    });
}