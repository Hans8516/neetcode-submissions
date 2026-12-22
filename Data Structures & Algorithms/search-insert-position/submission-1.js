class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    searchInsert(nums, target) {
        return this.binarySearch(nums, 0, nums.length-1, target)
    }

    binarySearch(nums, start, end, target) {
        if(start>end) {
            return nums.length;
        }
        let mid = Math.floor((start+end)/2);
        let result = nums.length;
        if(nums[mid]>=target) {
            result = Math.min(mid, result);
        }
        
        return Math.min(result,
        this.binarySearch(nums, start, mid-1, target),
        this.binarySearch(nums, mid+1, end, target))
    }
}
