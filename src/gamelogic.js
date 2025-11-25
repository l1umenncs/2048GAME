import Game from './classes/Game'

const game = new Game()
let tileList = []

function render(list, styleList) {
    if (game.isGameOver()) {
        document.getElementById("gameOver").classList.remove("hidden");
    }
    function updateScoreUI() {
        document.getElementById("score").innerText = game.score;
    }
    const gameTiles = document.querySelector(".gameTiles");
    const actualIds = [];

    for (let y = 0; y < list.length; y++) {
        for (let x = 0; x < list[y].length; x++) {

            const item = list[y][x];
            if (!item) continue;

            const coords = `${x}-${y}`;
            actualIds.push(item.id);

            let tileObj = tileList.find(t => t.id === item.id);

            if (!tileObj) {
                const tile = document.createElement("div");
                tile.classList.add("tile");
                tile.innerHTML = item.value;

                applyTileColor(tile, item.value);
                tile.style = styleList[coords];

                gameTiles.appendChild(tile);

                tileList.push({
                    id: item.id,
                    dom: tile
                });
            } else {
                tileObj.dom.innerHTML = item.value;
                applyTileColor(tileObj.dom, item.value);
                tileObj.dom.style = styleList[coords];
            }
        }
    }

    tileList = tileList.filter(tileObj => {
        if (!actualIds.includes(tileObj.id)) {
            tileObj.dom.remove();
            return false;
        }
        return true;
    });
}


function applyTileColor(tileDom, value) {
    tileDom.className = "tile";
    tileDom.classList.add(`tile-${value}`);
}

export default function start(){

    const newGameBtn = document.querySelector(".newGame")
        newGameBtn.addEventListener("click", () => {
            document.getElementById("gameOver").classList.add("hidden");

            document.querySelector(".gameTiles").innerHTML = "";
            tileList = [];

            game.newGame();
            render(game.tiles, game.styleTable);

            updateScoreUI();
            updateBestScore();
        }
    );

        document.addEventListener("keydown", (e) => {
            let moved = false;

            if (e.code == "ArrowLeft") { game.moveLeft(); moved = true; }
            if (e.code == "ArrowRight") { game.moveRight(); moved = true; }
            if (e.code == "ArrowUp") { game.moveUp(); moved = true; }
            if (e.code == "ArrowDown") { game.moveDown(); moved = true; }

            if (moved) {
                game.spawnTile();
                render(game.tiles, game.styleTable);

                updateScoreUI();
                updateBestScore();

                if (game.isGameOver()) {
                    document.getElementById("gameOver").classList.remove("hidden");
                }
            }
        });
    
    function updateScoreUI() {
        document.getElementById("score").innerText = game.score;
    }
        
    function updateBestScore() {
        let best = localStorage.getItem("bestScore") || 0;

        if (game.score > best) {
            best = game.score;
            localStorage.setItem("bestScore", best);
        }

        document.getElementById("best-score").innerText = best;
    }

} 