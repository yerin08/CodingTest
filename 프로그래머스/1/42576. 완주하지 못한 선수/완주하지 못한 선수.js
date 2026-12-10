function solution(participant, completion) {
    const pMap = new Map();
    
    for (const p of participant) {
        pMap.set(p, (pMap.get(p) || 0) + 1);
    }
    
    for (const c of completion) {
        pMap.set(c, pMap.get(c) - 1);
    }
    
    for (const [name, count] of pMap) {
        if (count === 1) return name;
    }
}