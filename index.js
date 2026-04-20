const container = document.querySelector('#container');
const sizeBtn = document.querySelector('#size-btn');
const resetBtn = document.querySelector('#reset-btn');
const GRID_PIXELS = 960;


function createGrid(size) {
    // Clear existing content
    container.innerHTML = '';

    const totalSquares = size * size;
    const squareSize = GRID_PIXELS / size;

    for (let i = 0; i < totalSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('square');
        
        // Dimensions setting
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        // Event listener for the "drawing" effect
        square.addEventListener('mouseenter', () => {
            square.classList.add('active');
        });

        container.appendChild(square);
    }
}

// size button event listener
sizeBtn.addEventListener('click', () => {
    let input = prompt("Enter squares per side (1-100):");
    let num = parseInt(input);

    if (num > 0 && num <= 100) {
        createGrid(num);
    } else {
        alert("Invalid input! Please enter a number between 1 and 100.");
    }
});

resetBtn.addEventListener('click', () => {
    container.innerHTML = "";
})

createGrid(16);