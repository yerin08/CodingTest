function solution(arr) {
    arr.sort((a, b) => b - a);
    
    let count = 1;
    let lcm = 1;
    let flag = false;
    
    while(flag === false) {
        count++;
        lcm = arr[0] * count;
        for (const i of arr) {
            if (lcm % i === 0) {
                flag = true;
            } else {
                flag = false;
                break;
            }
        }
    }
    
    return lcm;
}