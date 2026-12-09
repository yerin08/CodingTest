function solution(nums) {
    const types = new Set(nums).size;
    
    return Math.min(types, nums.length / 2);
}