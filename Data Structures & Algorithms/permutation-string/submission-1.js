class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {

        if(s1.length>s2.length) return false;

        let s1Map = new Array(26).fill(0);
        let s2Map = new Array(26).fill(0);
        for(let s of s1) {
            s1Map[s.charCodeAt('0')-97]++;
        }

        let start=0, end=0;
        while(end<s2.length){
            if (s1Map.every((val, i) => val === s2Map[i])) {return true;}

            s2Map[s2[end].charCodeAt('0')-97]++;

            end++;

            if (end - start > s1.length) {
                 s2Map[s2[start].charCodeAt('0')-97]--;
                 start++;
            }
        }
        if (s1Map.every((val, i) => val === s2Map[i])) {return true;}
        return false;
    }
}
