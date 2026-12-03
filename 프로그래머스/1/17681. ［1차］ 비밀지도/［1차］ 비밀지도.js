function solution(n, arr1, arr2) {
    let map = [];
    
    for (let i = 0; i < n; i++) {
        let answer = '';
        
        for(const j of (arr1[i] | arr2[i]).toString(2).padStart(n, '0')) {
            if (j == 1) {
                answer += '#';
            } else {
                answer += ' ';
            }
        }
        
        map.push(answer);
    }
    
    return map;
}