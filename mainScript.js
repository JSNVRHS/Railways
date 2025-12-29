// menu part
const playerNameInput = document.querySelector('#player-name');
const startGameButton = document.querySelector('#start-game-btn');
const rulesPopup = document.querySelector('#rules-popup');
const rulesButton = document.querySelector('#rules-btn');
const closeRulesButton = document.querySelector('#close-rules-btn');
const difficultyButtons = document.querySelectorAll('.difficulty-btn');

//game part
const gameScreen = document.querySelector("#game-screen");
const mainMenu = document.querySelector(".menu");
const playerNameDisplay = document.querySelector("#player-name-display");
const timerDisplay = document.querySelector("#timer-display");
const gameGrid = document.querySelector("#game-grid");


console.log("Atay Eshimbekov DZJU2B")

const railCurvedImage = 'url("photos/railCurved.png")';
const railStraightImage = 'url("photos/railStraight.png")';
let activeTile = null;
let currentRotation = 0;
let timeInterval;
let gameInProgress = false;

let difficulty;

// unsolved level data 
const levelData = [
    [1, 2.2, 1, 1 ,4],
    [1, 1, 1, 3.1, 4],
    [3.1, 1, 2.1, 1, 1],
    [1, 1, 1, 4, 1],
    [1, 1, 2.4, 1, 1],
];

const levelData2 = [
    [4,1,3.2,1,1],
    [1,2.1,1,1,2.1],
    [3.1,4,2.4,1,1],
    [1,1,1,4,1],
    [1,1,1,1,1],
];

const levelData3 = [
    [1,1,3.2,1,1],
    [1,1,1,1,3.1],
    [1,2.1,3.1,1,1],
    [1,4,1,1,1],
    [1,3.2,1,1,2.1]]

const levelData4= [
    [1,1,1,3.2,1],
    [1,1,1,1,1],
    [3.1,1,2.2,1,2.2],
    [1,1,1,1,1],
    [1,1,4,2.4,1]
]




const levelData5 = [
    [1, 1 ,3.2 ,1 ,1],
    [1 ,2.3 ,1 ,1 ,1],
    [3.1, 1 ,1, 2.4, 1],
    [1, 1, 3.1 ,4 ,1],
    [1 ,2.1 ,1 ,1 ,1]

]

const levelDataHard1 = [
    [1,2.2,4,4,1,3.2,1],
    [3.1,1,1,1,1,1,1],
    [1,1,3.1,1,1,1,1],
    [1,1,1,2.4,1,1,1],
    [2.4,1,2.2,1,3.2,1,4],
    [1,1,1,1,1,1,1],
    [1,1,1,3.2,1,1,1]
]

const levelDataHard4 = [
    [1,1,1,1,1,1,1],
[1,1,1,3.1,1,2.1,1],
[1,1,2.4,1,1,1,1],
[1,3.2,1,4,1,3.2,1],
[1,1,2.1,1,2.2,1,1],
[3.1,1,1,1,1,2.4,1],
[1,1,1,1,1,1,1]
]


// the solved versions 

const levelDataHard1Solved = [
    [6.1, 8.2, 4, 4, 6.1, 9.2, 6.2],
     [9.1, 5.1, 6.1, 6.2, 5.1, 6.1, 6.3],
 [5.1, 5.1, 9.1, 5.1, 5.1, 6.4, 6.2],
 [5.1, 6.4, 6.3, 8.4, 6.3, 6.1, 6.3],
 [8.4, 5.2, 8.2, 6.1, 9.2, 6.3, 4],
 [6.1, 5.2, 6.3, 6.4, 5.2, 5.2, 6.2],
 [6.4, 5.2, 5.2, 9.2, 5.2, 5.2, 6.3]
]



const levelDataHard1SolvedAlternative = [
    [6.1, 8.2, 4, 4, 6.1, 9.2, 6.2],
 [9.1, 5.1, 6.1, 6.2, 6.4, 6.2, 5.1],
 [5.1, 5.1, 9.1, 5.1, 6.1, 6.3, 5.1],
 [5.1, 6.4, 6.3, 8.4, 6.3, 6.1, 6.3],
[8.4, 5.2, 8.2, 6.1, 9.2, 6.3, 4],
 [6.1, 5.2, 6.3, 6.4, 5.2, 5.2, 6.2],
 [6.4, 5.2, 5.2, 9.2, 5.2, 5.2, 6.3]
]

const  levelDataHard4Solved = [
    [6.1, 5.2, 6.2, 6.1, 6.2, 6.1, 6.2],
    [6.4, 6.2, 5.1, 9.1, 6.4, 8.1, 5.1],
     [6.1, 6.3, 8.4, 6.3, 6.1, 5.2, 6.3],
     [6.4, 9.2, 6.2, 4, 6.4, 9.2, 6.2],
     [6.1, 5.2, 8.1, 6.1, 8.2, 6.1, 6.3],
     [9.1, 6.1, 6.2, 5.1, 5.1, 8.4, 6.2],
     [6.4, 6.3, 6.4, 6.3, 6.4, 5.2, 6.3]
]




const levelDataSolved2 = [
    [4, 6.1, 9.2, 5.2, 6.2],
[6.1, 8.1, 6.1, 5.2, 8.1],
[9.1, 4, 8.4, 5.2, 6.2],
 [5.1, 6.1, 6.2, 4, 5.1],
[6.4, 6.3, 6.4, 5.2, 6.3],
];




const levelDataSolved3 = 
[
    [6.1, 5.2, 9.2, 5.2, 6.2],
    [6.4, 6.2, 6.1, 6.2, 9.1],
    [6.1, 8.1, 9.1, 5.1, 5.1],
    [5.1, 1, 5.1, 5.1, 5.1],
    [6.4, 9.2, 6.3, 6.4, 8.1]
]

const levelDataSolved4 = [
    [6.1, 6.2, 6.1, 9.2, 6.2],
 [5.1, 6.4, 6.3, 6.1, 6.3],
 [9.1, 6.1, 8.2, 6.4, 8.2],
 [5.1, 5.1, 6.4, 6.2, 5.1],
 [6.4, 6.3, 2.4, 8.4, 6.3]
]

const levelDataSolved5 = [
    [6.1, 5.2, 9.2, 5.2, 6.2],
    [5.1, 8.3, 6.2, 6.1, 6.3],
    [9.1, 5.1, 5.1, 8.4, 6.2],
    [5.1, 5.1, 9.1, 4, 5.1],
    [6.4, 8.1, 6.4, 5.2, 6.3]
]


console.log(levelData[4][2]);
const levelDataSolved = [

[6.1, 8.2, 6.1, 6.2, 4],
[5.1, 5.1, 5.1, 9.1, 4],
[9.1, 6.4, 8.1, 6.4, 6.2],
[5.1, 6.1, 6.2, 4, 5.1],
[6.4, 6.3, 8.4, 5.2,6.3],
];

  




let originalTerrainState;
let actualMap;



const handleDifficultySelection = event => {
    if (event.target.classList.contains('difficulty-btn')) {
        difficultyButtons.forEach(btn => btn.classList.remove('selected'));
        event.target.classList.add('selected');

        if (event.target.id === 'Easy') {
            difficulty = "Easy";
        } else if (event.target.id === 'Hard') {
            difficulty = "Hard";
        }

        console.log("Selected difficulty:", difficulty);
        checkStartGameAvailability();
    }
};

// Open/close the rules popup good
const openRulesPopup = () => rulesPopup.style.display = 'flex';
const closeRulesPopup = () => rulesPopup.style.display = 'none';

// Rules button functionality good
rulesButton.addEventListener('click', openRulesPopup);
// Close rules popup functionality good
closeRulesButton.addEventListener('click', closeRulesPopup);

// Check if Start Game button should be enabled or disabled good
const checkStartGameAvailability = () => {
    const nameEntered = playerNameInput.value.trim() !== '';
    const difficultySelected = document.querySelector('.difficulty-btn.selected') !== null;
    startGameButton.disabled = !(nameEntered && difficultySelected);
};
let solvedLevelData;
let solvedLevelDataAlternative;

// Function to start the game
function startGame() {
    if (gameInProgress) return;
    gameInProgress = true;

    mainMenu.style.display = "none";
    gameScreen.style.display = "flex";
    const playerName = playerNameInput.value;
    playerNameDisplay.textContent = playerName;
    
    // Randomly choose the map
    const allEasyLevels = [levelData, levelData2];
    const allHardLevels = [levelDataHard1,levelDataHard4];
    const selectedIndex = Math.floor(Math.random() * allEasyLevels.length);
    const selectedIndexHard = Math.floor(Math.random() * allHardLevels.length);
    //selectedIndexHard = 1;
    if (difficulty == "Hard") {
        originalTerrainState = JSON.parse(JSON.stringify(allHardLevels[selectedIndexHard]));
        actualMap = JSON.parse(JSON.stringify(allHardLevels[selectedIndexHard]));
        
        

        if (selectedIndexHard == 0) {
            solvedLevelData = levelDataHard1Solved;
            solvedLevelDataAlternative = levelDataHard1SolvedAlternative;
        } else if (selectedIndexHard == 1) {
            solvedLevelData = levelDataHard4Solved;
        }
    } else {
        originalTerrainState = JSON.parse(JSON.stringify(allEasyLevels[selectedIndex]));
        actualMap = JSON.parse(JSON.stringify(allEasyLevels[selectedIndex]));

        if (selectedIndex == 0) {
            solvedLevelData = levelDataSolved;
        } else if (selectedIndex == 1) {
            solvedLevelData = levelDataSolved2;
        } else if (selectedIndex == 2) {
            solvedLevelData = levelDataSolved3;
        } else if (selectedIndex == 3) {
            solvedLevelData = levelDataSolved4;
        } else if (selectedIndex == 4) {
            solvedLevelData = levelDataSolved5;
        }
    }

    
    startTimer();
    setupGrid(solvedLevelData);
}

// Function to start a timer good
const startTimer = () => {
    let seconds = 0;
    timeInterval = setInterval(() => {
        seconds++;
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
    }, 1000);
};


// Function to setup the grid based on difficulty
function setupGrid(solvedLevelData) {
    let gridSize;
    if (difficulty == "Easy") {
        gridSize = 5;
    } else {
        gridSize = 7;
    }
    
    gameGrid.innerHTML = '';
    gameGrid.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;
    const cellSize = 100 / gridSize;
    gameGrid.style.gridAutoRows = `${cellSize}%`;

    for (let row = 0; row < gridSize; row++) {
        for (let col = 0; col < gridSize; col++) {
            const cell = document.createElement("div");
            cell.classList.add("grid-cell");
            cell.dataset.row = row;
            cell.dataset.col = col;
            const terrainType = originalTerrainState[row][col];

            
            setTerrainImage(cell, row, col, terrainType);

            
            cell.dataset.originalTerrainType = terrainType;

            
            let tile;
            if (terrainType >= 2.1 && terrainType <= 2.4) {
                tile = new MountainTile(terrainType, row, col);
            } else if (terrainType === 3.1 || terrainType === 3.2) {
                tile = new BridgeTile(terrainType, row, col);
            } else if (terrainType === 1) {
                tile = new EmptyTerrainTile(terrainType, row, col);
            }

            if (tile) {
                tile.setCell(cell); 
                cell.tile = tile; 
            }

            
            cell.addEventListener("click", () => placeRail(row, col));
            gameGrid.appendChild(cell);
        }
    }
}


// actual map initialization!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
// function initializeActualMap() {
//     actualMap = JSON.parse(JSON.stringify(levelData));
// }

function checkWinCondition() {
    // First check against the primary solution
    let primarySolutionMatch = true;
    for (let i = 0; i < actualMap.length; i++) {
        for (let j = 0; j < actualMap[i].length; j++) {
            if (actualMap[i][j] !== solvedLevelData[i][j]) {
                primarySolutionMatch = false;
                break;
            }
        }
        if (!primarySolutionMatch) break;
    }

    // prime true
    if (primarySolutionMatch) return true;

    // false if no alt
    if (!solvedLevelDataAlternative) return false;

    // check alt
    let alternativeSolutionMatch = true;
    for (let i = 0; i < actualMap.length; i++) {
        for (let j = 0; j < actualMap[i].length; j++) {
            if (actualMap[i][j] !== solvedLevelDataAlternative[i][j]) {
                alternativeSolutionMatch = false;
                break;
            }
        }
        if (!alternativeSolutionMatch) break;
    }

    return alternativeSolutionMatch;
}
// Function to win
function handleWin() {
    clearInterval(timeInterval);
    
    //winning popup
    const winPopup = document.createElement('div');
    winPopup.classList.add('win-popup');

    const winMessage = document.createElement('div');
    winMessage.classList.add('win-message');
    winMessage.textContent = `Congratulations, ${playerNameDisplay.textContent}!`;

    const timeMessage = document.createElement('div');
    timeMessage.classList.add('time-message');
    timeMessage.textContent = `Your completion time: ${timerDisplay.textContent}`;

    const closeButton = document.createElement('button');
    closeButton.classList.add('close-button');
    closeButton.textContent = 'Return to Main Menu';
    closeButton.addEventListener('click', () => {
        winPopup.remove();
        location.reload(); 
    });

    winPopup.appendChild(winMessage);
    winPopup.appendChild(timeMessage);
    winPopup.appendChild(closeButton);

    document.body.appendChild(winPopup);

    console.log("You won!");
    console.log("Your time: " + timerDisplay.textContent);
}


function setTerrainImage(cell, row, col, terrainType) {
    switch (terrainType) {
        case 1:
            cell.style.backgroundImage = "url('photos/emptyRoad.png')";
            break;
        case 2.1:
        case 2.2:
        case 2.3:
        case 2.4:
            cell.style.backgroundImage = "url('photos/mountain.png')";
            if (terrainType == 2.2) {
                cell.style.transform = "rotate(90deg)";
            } else if (terrainType == 2.1) {
                cell.style.transform = "rotate(-180deg)";
            } else if (terrainType == 2.4) {
                cell.style.transform = "rotate(270deg)";
            }
            break;
        case 3.1:
        case 3.2:
            cell.style.backgroundImage = "url('photos/bridge.png')";
            if (terrainType == 3.2) {
                cell.style.transform = "rotate(90deg)";
            }
            break;
        case 4:
            cell.style.backgroundImage = "url('photos/oasis.png')";
            break;
    }
    cell.style.backgroundSize = "cover";
    cell.style.backgroundPosition = "center";
    cell.style.backgroundRepeat = "no-repeat";
}



class Tile {
    constructor(type, row, col) {
        this.type = type;
        this.row = row;
        this.col = col;
        this.cell = null; 
    }

    setCell(cell) {
        this.cell = cell; 
    }

    placeRail() {
        console.warn("placeRail method should be overridden in subclasses");
    }
}

// Mountain tile class (cannot rotate)
class MountainTile extends Tile {
    constructor(type, row, col) {
        if (![2.1, 2.2, 2.3, 2.4].includes(type)) {
            console.error("Invalid mountain type:", type, row, col);
        }
        super(type, row, col);
    }

    placeRail() {
        if (!this.cell) return;
        
        this.cell.style.backgroundImage = "url('photos/mountainRail.png')";

        
        switch (this.type) {
            case 2.1:
                this.cell.style.transform = "rotate(-180deg)";
                actualMap[this.row][this.col] = 8.1;
                break;
            case 2.2:
                this.cell.style.transform = "rotate(90deg)";
                actualMap[this.row][this.col] = 8.2;
                break;
            case 2.3:
                this.cell.style.transform = "rotate(0deg)";
                actualMap[this.row][this.col] = 8.3;
                break;
            case 2.4:
                this.cell.style.transform = "rotate(270deg)";
                actualMap[this.row][this.col] = 8.4;
                break;
            default:
                console.error("Invalid mountain type:", this.type);
        }
        console.log (actualMap);

        if (checkWinCondition()) {
            handleWin();
        }
    }
}

// Bridge tile class (cannot rotate)
class BridgeTile extends Tile {
    constructor(type, row, col) {
        if (![3.1, 3.2].includes(type)) {
            console.error("Invalid bridge type:", type, row, col);
        }
        super(type, row, col);
    }

    placeRail() {
        if (!this.cell) return;
        
        this.cell.style.backgroundImage = "url('photos/bridgeRail.png')";

        switch (this.type) {
            case 3.1:
                this.cell.style.transform = "rotate(0deg)";
                actualMap[this.row][this.col] = 9.1;
                break;
            case 3.2:
                this.cell.style.transform = "rotate(90deg)";
                actualMap[this.row][this.col] = 9.2;
                break;
            default:
                console.error("Invalid bridge type:", this.type);
        }
        console.log (actualMap);

        if (checkWinCondition()) {
            handleWin();
        }
    }
}

// Empty terrain tile class (can rotate)
class EmptyTerrainTile extends Tile {
    constructor(type, row, col) {
        super(1, row, col);
        this.clickCount = 0;
    }

    placeRail() {
        if (!this.cell) return;
        
        this.clickCount = (this.clickCount + 1) % 8;
        
        if (this.clickCount <= 1) {
            
            this.cell.style.backgroundImage = railStraightImage;
            this.cell.style.transform = `rotate(${this.clickCount * 90}deg)`;
            
            
            actualMap[this.row][this.col] = this.clickCount === 0 ? 5.1 : 5.2;
            
        } else {
            
            this.cell.style.backgroundImage = railCurvedImage;
            this.cell.style.transform = `rotate(${(this.clickCount - 2) * 90}deg)`;
            
            
            // 6.1: up-left 
            // 6.2: left-down 
            // 6.3: down-right 
            // 6.4: right-up 
            const curvedRailRotation = (this.clickCount - 2) % 4; 
            actualMap[this.row][this.col] = 6 + (curvedRailRotation + 1) / 10;
        }

        // Debug log
        console.log(`Tile at ${this.row},${this.col}: ${actualMap[this.row][this.col]}`);
        console.log(actualMap);
        if (checkWinCondition()) {
            handleWin();
        }
    }
}


playerNameInput.addEventListener('input', checkStartGameAvailability);
difficultyButtons.forEach(button => button.addEventListener('click', handleDifficultySelection));

startGameButton.addEventListener('click', startGame);


const placeRail = (row, col) => {
    const cell = document.querySelector(`[data-row='${row}'][data-col='${col}']`);
    if (!cell) return;

    const terrainType = originalTerrainState[row][col];

    
    if (!cell.tile) {
        let tile;
        if (Math.floor(terrainType) === 2) {
            tile = new MountainTile(terrainType, row, col);
        } else if (Math.floor(terrainType) === 3) {
            tile = new BridgeTile(terrainType, row, col);
        } else if (terrainType === 1) {
            tile = new EmptyTerrainTile(terrainType, row, col);
        }
        
        if (tile) {
            tile.setCell(cell);
            cell.tile = tile;
        }
    }

    
    if (cell.tile) {
        cell.tile.placeRail();
    }
};


checkStartGameAvailability();