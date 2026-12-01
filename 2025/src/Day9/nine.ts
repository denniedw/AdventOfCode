import * as fs from 'fs';
interface redTilePosition {
    x: number;
    y: number;
}

const PartOne = (tiles: redTilePosition[]) => {
    tiles.sort((a, b) => a.x - b.x || a.y - b.y);

    let biggestSquareSize = 0;

    for(let i = 0; i < tiles.length; i++){
        for(let j = i + 1; j < tiles.length; j++){
            let startTile = tiles[i];
            let endTile = tiles[j];

            let distanceX = Math.abs(endTile.x - startTile.x) + 1;
            let distanceY = Math.abs(endTile.y - startTile.y) + 1;

            let size = distanceX * distanceY;

            if(size > biggestSquareSize){
                biggestSquareSize = size;
            }
        }
    }

    console.log(biggestSquareSize);
}

const GetData = (file: string) => {
    let tiles: redTilePosition[] = [];

    fs.readFileSync(file, 'utf-8').split('\n').map(line => {
        tiles.push({x: parseInt(line.split(',')[0]), y: parseInt(line.split(',')[1])});
    });

    return tiles;
}

PartOne(GetData('test.txt'));
PartOne(GetData('input.txt'));
