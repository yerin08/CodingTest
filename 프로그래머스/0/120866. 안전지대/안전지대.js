function solution(board) {
    const n = board.length;
    
    const dx = [-1, -1, -1, 0, 0, 1, 1, 1];
    const dy = [-1, 0, 1, -1, 1, -1, 0, 1];
    
    const checkBoard = board.map(row => [...row]);
    
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            // 지뢰(1)를 발견한 경우
            if (board[i][j] === 1) {
                for (let d = 0; d < 8; d++) {
                    const nx = i + dx[d];
                    const ny = j + dy[d];
                    
                    if (nx >= 0 && nx < n && ny >= 0 && ny < n) {
                        checkBoard[nx][ny] = 1;
                    }
                }
            }
        }
    }
    
    let answer = 0;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (checkBoard[i][j] === 0) {
                answer++;
            }
        }
    }
    
    return answer;
}