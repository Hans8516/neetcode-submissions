class Solution {
    /**
     * @param {number} target
     * @param {number[]} nums
     * @return {number}
     */
    minSubArrayLen(target, nums) {
        let start=0, end=0;
        let sum = 0;
        let result = Infinity;
        while(end<=nums.length) {
            if(sum<target) {
                sum = sum+nums[end];
                end++;
            } else {
                result = Math.min(result, end-start);
                sum = sum-nums[start];
                start++;
            }
        }
        if(result==Infinity) return 0;
        return result;
    }
}
