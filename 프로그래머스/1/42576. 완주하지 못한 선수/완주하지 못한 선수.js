function solution(participant, completion) {
    let pMap = new Map();
    
    participant.forEach((p) => {
        pMap.set(p, (pMap.get(p) || 0) + 1);
    })
    
    completion.forEach((c) => {
        pMap.set(c, pMap.get(c) - 1);
    })
    
    for (const [name, count] of pMap) {
        if (count === 1) return name;
    }
}