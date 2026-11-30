function solution(people, limit) {
    people.sort((a, b) => b - a);
    
    let boat = 0, i = 0, j = people.length - 1;
    
    while (i <= j) {
        if (people[i] + people[j] <= limit) j--;
        i++;
        boat++;
    }
    
    return boat;
}