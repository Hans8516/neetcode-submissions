class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     */
    containsNearbyDuplicate(nums, k) {
        let start=0, end=0;
        let presence = {}
        while (end - start <= k && end < nums.length) {
        if (presence[nums[end]] > 0) {
            return true;
        }

        presence[nums[end]] = (presence[nums[end]] || 0) + 1;
        end++;
    }

        while (end < nums.length) {
        presence[nums[start]]--;
        start++;

        if (presence[nums[end]] > 0) {
            return true;
        }

        presence[nums[end]] = (presence[nums[end]] || 0) + 1;
        end++;
    }
    return false
}}
