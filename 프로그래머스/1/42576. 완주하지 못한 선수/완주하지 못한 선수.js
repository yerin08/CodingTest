function solution(participant, completion) {
    let p_map = new Map();
    
    participant.forEach((p) => {
        if (p_map.has(p)) {
            p_map.set(p, p_map.get(p) + 1);
            return;
        }
        p_map.set(p, 1);
    })
    
    completion.forEach((c) => {
        if (p_map.has(c)) {
            p_map.set(c, p_map.get(c) - 1);
        }
    })
    
    for (const [key, value] of p_map) {
        if (value === 1) return key;
    }
}