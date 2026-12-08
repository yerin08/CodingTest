function solution(nums) {
    let arr = [];
    
    for (const num of nums) {
        if (!arr.includes(num)) {
            arr.push(num);
        }
    }
    
    if (arr.length >= nums.length / 2) {
        return nums.length / 2;
    } else {
        return arr.length;
    }
}