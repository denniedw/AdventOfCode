"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fs = require("fs");
var PartOne = function (tiles) {
    tiles.sort(function (a, b) { return a.x - b.x || a.y - b.y; });
    var biggestSquareSize = 0;
    for (var i = 0; i < tiles.length; i++) {
        for (var j = i + 1; j < tiles.length; j++) {
            var startTile = tiles[i];
            var endTile = tiles[j];
            var distanceX = Math.abs(endTile.x - startTile.x) + 1;
            var distanceY = Math.abs(endTile.y - startTile.y) + 1;
            var size = distanceX * distanceY;
            if (size > biggestSquareSize) {
                biggestSquareSize = size;
            }
        }
    }
    console.log(biggestSquareSize);
};
var GetData = function (file) {
    var tiles = [];
    fs.readFileSync(file, 'utf-8').split('\n').map(function (line) {
        tiles.push({ x: parseInt(line.split(',')[0]), y: parseInt(line.split(',')[1]) });
    });
    return tiles;
};
PartOne(GetData('test.txt'));
PartOne(GetData('input.txt'));
