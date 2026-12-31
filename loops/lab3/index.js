function findLongestWordLength(str){

    let words = str.trim().split(" ");
    let count = 0;
    
    for (let word of words) {
    
        if (word.length > count) {
            count = word.length;
        }
    }

   
    return count;
}
