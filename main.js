class Vertex {
    constructor() {
        this.visited = false;
        this.prev = null;
    }
}

const knightMoves = (start, end) => {
    const board = Array.from({ length: 8 }, () => Array.from({ length: 8 }, () => new Vertex()));
    const moves = [
        [1, 2], [2, 1], [-1, 2], [2, -1],
        [1, -2], [-2, 1], [-1, -2], [-2, -1]
    ];
    const ret = [];

    const bfs = [start];
    board[start[0]][start[1]].visited = true;
    for (const pos of bfs) {
        for (const move of moves) {
            let xPos = pos[0] + move[0], yPos = pos[1] + move[1];
            if (xPos >= 0 && xPos < 8 && yPos >= 0 && yPos < 8 && !board[xPos][yPos].visited) {
                bfs.push([xPos, yPos]);
                board[xPos][yPos].visited = true;
                board[xPos][yPos].prev = pos;

                if (xPos === end[0] && yPos === end[1]) {
                    while (board[xPos][yPos].prev !== null) {
                        ret.push([xPos, yPos]);
                        [xPos, yPos] = board[xPos][yPos].prev;
                    }
                    ret.push(start);
                    return ret.reverse();
                }
            }
        }
    }
}

console.log(knightMoves([0,0],[7,7]));