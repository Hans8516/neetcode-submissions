class Solution {
    /**
     * @param {number[]} arr
     * @param {number} k
     * @param {number} x
     * @return {number[]}
     */
    findClosestElements(arr, k, x) {
        let startIndex = 0
        if(arr[0]>=x) {
            startIndex = 0
        } else if (arr[arr.length-1]<=x) {
            startIndex = arr.length-1;
        } else {
            for(let i = 0;i<arr.length; i++) {
            if(arr[i]>x){
                if(arr[i-1]==x) {
                    startIndex=i-1;
                } else {
                    startIndex = x-arr[i-1] <= arr[i]-x ? i-1 : i
                }
                break;
            }
          }
        }
        k=k-1;
        let endIndex=startIndex;
        while(k>0) {
            console.log(startIndex, endIndex);
            let startIndexDiff = startIndex-1>=0 ? x-arr[startIndex-1] : Infinity;
            let endIndexDiff = endIndex+1<arr.length ? arr[endIndex+1] - x : Infinity;
            if(startIndexDiff<=endIndexDiff) {
                startIndex--;
                k--;
            } else {
                endIndex++;
                k--;
            }
        }
        return arr.slice(startIndex,endIndex+1);
    }
}
