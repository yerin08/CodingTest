function solution(k, tangerine) {
    let t_count = [];
    
    for (const item of tangerine) {
        if (t_count[item-1] == null) {
            t_count[item-1] = 1;
            continue;
        }
        t_count[item-1] += 1;
    }
    t_count.sort((a, b) => b - a);
    
    for (let i = 0; i < t_count.length; i++) {
        k -= t_count[i];
        if (k <= 0) {
            return i+1;
        }
    }
}