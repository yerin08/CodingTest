function solution(cards1, cards2, goal) {
    for (const word of goal) {
        if (cards1[0] === word) {
            cards1.splice(0, 1);
        } else if (cards2[0] === word) {
            cards2.splice(0, 1);
        } else {
            return 'No';
        }
    }
    return 'Yes';
}