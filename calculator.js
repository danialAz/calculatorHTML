let runningTotal = 0;
let buffer = "0";
let previousOperator;

const screen = document.querySelector('.screen');
function updateScreen() {
    screen.textContent = buffer;
}


function buttonClick(value) {
    if (isNaN(parseInt(value))) {
        handleSymbol(value);
    } else {
        handleNumber(value);
    }
    updateScreen()

}

function handleNumber(value) {
    if (buffer === "0") {
        buffer = value;
    } else {
        buffer += value;
    }
    updateScreen();
}

function handleMath(value) {
    if (buffer === "0") {
        return;
    }
    previousOperator = value;

    const integerBuffer = parseInt(buffer);
    if (runningTotal == 0) {
        runningTotal = integerBuffer;
    } else {
        calculateOperation(integerBuffer);
    }


    buffer = "0"


}

function calculateOperation(integerBuffer) {
    if (previousOperator === "+") {
        runningTotal += integerBuffer;
    } else if (previousOperator === "-") {
        runningTotal -= integerBuffer;
    } else if (previousOperator === "x") {
        runningTotal *= integerBuffer;
    } else if (previousOperator === "/") {
        runningTotal /= integerBuffer;
    }

    buffer = "0";

}

function handleSymbol(value) {
    switch (value) {
        case 'C':
            buffer = "0";
            runningTotal = 0;
            previousOperator = null;
            updateScreen();
            break;

        case '=':
            if (previousOperator == null) {
                return;

            }

            calculateOperation(parseInt(buffer));
            previousOperator = null;
            buffer = +runningTotal;
            runningTotal = 0;
            break;

        case '←':
            if (buffer.length === 1) {
                buffer = "0";
            } else {
                buffer = buffer.slice(0, -1);
            }
            updateScreen();
            break;

        case '+':
        case '-':
        case 'x':
        case '/':
            handleMath(value);
            break;

    }
}




function init() {

    updateScreen();
    document.querySelector('.calc-buttons').addEventListener('click', function (event) {
        buttonClick(event.target.innerText);
    });


    document.addEventListener('keydown', function (event) {
        const key = event.key;
        if (["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"].includes(key)) {
            buttonClick(key);
        }

        else if (key === 'Escape' || key === 'Delete') {
            buttonClick('C');
        }
        else if (key === 'Enter'|| key === '=') {

            buttonClick('=');
        }
        else if (key === 'Backspace') {
            buttonClick('←');
        }else if ([ "+", "-", "*", "/", "x" ].includes(key)) {
            buttonClick(key == '*' ? 'x' : key);
        }


    }
    );
}
init();

