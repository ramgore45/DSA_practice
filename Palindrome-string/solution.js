// 1st way = with internal methods

// function isPalindrome(str){
//     str = str.replaceAll(' ','')
//     let reversedStr = str.split('').reverse().join('')
//     if(str === reversedStr){
//         return true;
//     }
//     return false;
// }

// console.log("is 'racecar' Palindrome string ?", isPalindrome('racecar'))
// console.log("is 'madam' Palindrome string ?", isPalindrome('madam'))
// console.log("is 'abcd c b a' Palindrome string ?", isPalindrome('abcd c b a'))
// console.log("is 'hello' Palindrome string ?", isPalindrome('hello'))


// 2nd Way without interenal methods

function isPalindrome(str){
    let currentStr = '';
    for(let i=0; i<str.length; i++){
        if(str[i]!==' '){
            currentStr += str[i]
        }
    }

    let reversedStrArr = []
    for(let i=currentStr.length-1; i>=0; i--){
        reversedStrArr.push(currentStr[i])
    }

    let reverseStr = ''
    for ( let i=0; i<reversedStrArr.length; i++){
        reverseStr += reversedStrArr[i]
    }

    if(currentStr === reverseStr){
        return true;
    }
    return false
}

console.log("is 'racecar' Palindrome string ?", isPalindrome('racecar'))
console.log("is 'madam' Palindrome string ?", isPalindrome('madam'))
console.log("is 'abcd cba' Palindrome string ?", isPalindrome('abcd c b a'))
console.log("is 'hello' Palindrome string ?", isPalindrome('hello'))
