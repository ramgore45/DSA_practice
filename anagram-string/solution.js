// function anagram(str1, str2){
//     if (str1.length !== str2.length) {
//         return false;
//     }

//     let charCount1 = charWithCount(str1.toLowerCase());
//     let charCount2 = charWithCount(str2.toLowerCase());

//     for (let char in charCount1) {
//         if (charCount1[char] !== charCount2[char] || !charCount2[char]) {
//             return false;
//         }
//     }

//     return true;

//     // Alternatively, we can check if all characters in str1 are present in str2
//     // but this is less efficient than the above method.


//     for (let i=0; i<str1.length; i++) {
//         if(!str2.includes(str1[i])){
//             return false;
//         }
//     }
//     return true;
// }

// function charWithCount (str) {
//     const charCount = {};
//     for (let char of str) {
//         charCount[char] = (charCount[char] || 0) + 1;
//     }
//     return charCount;
// }

// console.log(anagram("listen", "silent")); // true
// console.log(anagram("hello", "bello")); // false
// console.log(anagram("abcd", "dcba")); // true
// console.log(anagram("hello", "heloo")); // true

// 2 nd way 

// function anagram (str1, str2) {
//     if(str1.split('').sort().join('')===str2.split('').sort().join('')){
//         return true;
//     }
//     return false;
// }

// anagram('hello', 'bello') // false
// anagram('abbd', 'addb') // false
// anagram('abcd', 'dcba') // true

// 3rd way without internal methods

function sortingString (str) {
    var strArray = []
    // splitting - without split internal mehtod
    for ( let i=0; i<str.length; i++) {
        strArray.push(str[i])
    }

    // sorting - without sort internal method
    isSwapped = false

    do{
        isSwapped = false
        for ( let i=0; i<strArray.length; i++) {
            if(strArray[i]>strArray[i+1]){
                let currentValue = strArray[i]
                strArray[i] = strArray[i+1]
                strArray[i+1] = currentValue
                isSwapped = true
            }
        }
    }while(isSwapped)

    // joining - wihtout join internal method
    finalString = ''

    for (let i=0; i<strArray.length; i++){
        finalString = finalString + strArray[i]
    }

    return finalString;
}

function anagram (str1, str2) {
    str1 = sortingString(str1)
    str2 = sortingString(str2)

    if(str1===str2){
        return true;
    }
    return false;
}

var isAnagram = anagram('hello', 'heelo')
console.log(isAnagram) // false

var isAnagram = anagram('abcd', 'bcda') 
console.log(isAnagram) // false