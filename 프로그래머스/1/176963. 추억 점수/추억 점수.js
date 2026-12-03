function solution(name, yearning, photo) {
    let answer = [];
    
    for (const i of photo) {
        let sum = 0;
        for (const j of i) {
            if(name.includes(j)) {
                sum += yearning[name.indexOf(j)];
            }
        }
        answer.push(sum);
    }
    
    return answer;
}