import Tile from "./Tile"

export default class Game {

    static generateStyleTable(tileCount, tileSize) {
        const table = {};

        for (let y = 0; y < tileCount; y++) {
            for (let x = 0; x < tileCount; x++) {

                const left = x * tileSize + x * 10;
                const top = y * tileSize + y * 10;

                table[`${x}-${y}`] = `left:${left}px; top:${top}px;`;
            }
        }

        return table;
    }

    constructor(){
        this.tileSize = 100
        this.tileCount = 4

        this.score = 0

        this.tiles = [
            [null, null, null, null, ],
            [null, null, null, null, ],
            [null, null, null, null, ],
            [null, null, null, null, ]
        ];
        
        this.styleTable = Game.generateStyleTable(this.tileCount, this.tileSize)
    }

    getTiles(){
        return this.tiles
    }
    newGame(){
        this.score = 0;

        this.tiles = [
            [null, null, null, null],
            [null, null, null, null],
            [null, null, null, null],
            [null, null, null, null]
        ];

        this.spawnTile()
        this.spawnTile()
    }

    findEmptyCoords(){

        let emptyCoords = []
        for (let y = 0; y < this.tiles.length; y++ ){
            for (let x = 0; x < this.tiles[y].length; x++ ){
                if (!this.tiles[y][x]) emptyCoords.push(`${x}-${y}`)
            }
        }


        return emptyCoords
    }
    
        spawnTile(x, y, v = Math.floor(Math.random() * 2 + 1) * 2){

            if (x === undefined || y === undefined){
            const emptyCoords = this.findEmptyCoords()
            let randomCoords = emptyCoords[Math.floor(Math.random() * emptyCoords.length)]
            const [newX, newY] = randomCoords.split("-")
            x = newX
            y = newY
        }

    
        this.tiles[y][x] = new Tile(v, +x, +y)
    }

    isCollide(tile){}

    compressLine(line) {
        let arr = line.filter(v => v !== null);

        for (let i = 0; i < arr.length - 1; i++) {
            if (arr[i] && arr[i + 1] && arr[i].value === arr[i + 1].value) {

                const newTile = arr[i].sumValues(arr[i + 1]);

                this.score += newTile.value;

                arr[i] = newTile;
                arr.splice(i + 1, 1);
            }
        }

        while (arr.length < this.tileCount) {
            arr.push(null);
        }

        return arr;
    }


        moveDown() {
        for (let x = 0; x < this.tileCount; x++) {

            let col = [];
            for (let y = 0; y < this.tileCount; y++) {
                col.push(this.tiles[y][x]);
            }

            col.reverse();
            col = this.compressLine(col);
            col.reverse();

            for (let y = 0; y < this.tileCount; y++) {
                this.tiles[y][x] = col[y];
            }
            this.updateTileCoords();
        }
    }
        moveUp() {
        for (let x = 0; x < this.tileCount; x++) {
            let col = [];
            for (let y = 0; y < this.tileCount; y++) {
                col.push(this.tiles[y][x]);
            }

            col = this.compressLine(col);

            for (let y = 0; y < this.tileCount; y++) {
                this.tiles[y][x] = col[y];
            }
            this.updateTileCoords();
        }
    }
        moveRight() {
        for (let y = 0; y < this.tileCount; y++) {
            let row = [...this.tiles[y]].reverse();
            row = this.compressLine(row);
            this.tiles[y] = row.reverse();
        }
        this.updateTileCoords();
    }
        moveLeft() {
        for (let y = 0; y < this.tileCount; y++) {
            let row = this.tiles[y];
            row = this.compressLine(row);
            this.tiles[y] = row;
        }
        this.updateTileCoords();
    }

    
    isGameOver() {
        for (let y = 0; y < this.tileCount; y++) {
            for (let x = 0; x < this.tileCount; x++) {
                if (!this.tiles[y][x]) return false;
            }
        }

        for (let y = 0; y < this.tileCount; y++) {
            for (let x = 0; x < this.tileCount - 1; x++) {
                if (this.tiles[y][x].value === this.tiles[y][x + 1].value) {
                    return false;
                }
            }
        }

        for (let x = 0; x < this.tileCount; x++) {
            for (let y = 0; y < this.tileCount - 1; y++) {
                if (this.tiles[y][x].value === this.tiles[y + 1][x].value) {
                    return false;
                }
            }
        }

        return true;
    }

        updateTileCoords() {
        for (let y = 0; y < this.tileCount; y++) {
            for (let x = 0; x < this.tileCount; x++) {
                if (this.tiles[y][x]) {
                    this.tiles[y][x].x = x;
                    this.tiles[y][x].y = y;
                }
            }
        }
    }
}
