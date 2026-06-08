// String Manipulation 
function reverseString(str) {
    return str.split('').reverse().join('');
}

console.log(reverseString("hello")); 
/* */ 

function countCharacters(str) {
    return str.length;
}

console.log(countCharacters("hello world")); 

/* */ 

function capitalizeWords(sentence) {
    return sentence
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

console.log(capitalizeWords("hello adedeji adewale"));


// Array Manipulation

function findMaximum(arr) {
    if (arr.length === 0) return null;
    return Math.max(...arr);
}

function findMinimum(arr) {
    if (arr.length === 0) return null;
    return Math.min(...arr);
}

console.log(findMaximum([1, 2, 3, 4, 7])); 
console.log(findMinimum([7, 2, 3, 4, 1])); 

/* */ 

function sumArray(arr) {
    return arr.reduce((accumulator, current) => accumulator + current, 0);
}

console.log(sumArray([1, 2, 3, 4, 6, 10]));

/* Mathematical Functions */ 

function factorial(n) {
    if (n < 0) return undefined; // Factorial for negative numbers doesn't exist
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

console.log(factorial(5));

/* */ 

function isPrime(num) {
    if (num <= 1) return false; 
    if (num === 2) return true;  
    if (num % 2 === 0) return false; 

    // Check odd factors up to the square root of num
    for (let i = 3; i <= Math.sqrt(num); i += 2) {
        if (num % i === 0) return false;
    }
    return true;
}

console.log(isPrime(17)); 
console.log(isPrime(15)); 

/* */ 

function generateFibonacci(terms) {
    if (terms <= 0) return [];
    if (terms === 1) return [0];

    const sequence = [0, 1];
    while (sequence.length < terms) {
        const nextTerm = sequence[sequence.length - 1] + sequence[sequence.length - 2];
        sequence.push(nextTerm);
    }
    return sequence;
}

console.log(generateFibonacci(10)); 

