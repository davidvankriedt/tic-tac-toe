
let player = 0;
let hasWon = false;

boxes = {};

function checkWin() {
    if (Object.hasOwn(boxes, 'top-middle')) {
        if ((boxes['top-left'] === player) && (boxes['top-middle'] === player) && (boxes['top-right'] === player)) {
            return true;
        }
    }
    if (Object.hasOwn(boxes, 'middle-middle')) {
        console.log('bruh');
        if ((boxes['top-middle'] === player) && (boxes['middle-middle'] === player) && (boxes['bottom-middle'] === player)) {
            return true;
        }
        if ((boxes['middle-left'] === player) && (boxes['middle-middle'] === player) && (boxes['middle-right'] === player)) {
            return true;
        }
        if ((boxes['top-left'] === player) && (boxes['middle-middle'] === player) && (boxes['bottom-right'] === player)) {
            return true;
        }
        if ((boxes['bottom-left'] === player) && (boxes['middle-middle'] === player) && (boxes['top-right'] === player)) {
            return true;
        }
    }
    if (Object.hasOwn(boxes, 'middle-left')) {
        if ((boxes['bottom-left'] === player) && (boxes['middle-left'] === player) && (boxes['top-left'] === player)) {
            return true;
        }
    }
    if (Object.hasOwn(boxes, 'middle-right')) {
        if ((boxes['bottom-right'] === player) && (boxes['middle-right'] === player) && (boxes['top-right'] === player)) {
            return true;
        }
    }
    if (Object.hasOwn(boxes, 'bottom-middle')) {
        if ((boxes['bottom-left'] === player) && (boxes['bottom-middle'] === player) && (boxes['bottom-right'] === player)) {
            return true;
        }
    }
    return false;
}

function displayWin() {
    document.getElementById('game-container').style.display = 'none';
    document.getElementById('end-game-msg').style.display = 'block';
    document.getElementById('end-game-msg').innerText = `Player ${player} won the game!`;
    hasWon = true;
}

document.querySelectorAll(".box").forEach((box) => {
    box.addEventListener('click', (e) => {
        const boxId = e.target.id;
        if (!Object.hasOwn(boxes, boxId) && !hasWon) {
            if (player === 0) {
                box.innerText = 'x'
            } else {
                box.innerText = 'o'
            }

            console.log('this box has not been tapped yet');
            boxes[boxId] = player
            console.log(`boxes: ${JSON.stringify(boxes)}`);
            
            if (checkWin()) {
                displayWin();
            }

            player = (player + 1) % 2
        }
    });
});