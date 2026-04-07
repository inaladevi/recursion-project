function fibs(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];

    let arr = [0, 1];
    for (let i = 2; i < n; i++) {
        arr.push(arr[i-1] + arr[i-2]);
    }
    return arr;
}

function fibsRec(n) {
    console.log("This was printed recursively");
    
    if (n === 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    else {
        const list = fibsRec(n-1);
        const nextNum = list[list.length - 1] + list[list.length - 2];
        return [...list, nextNum];
    }
}

console.log("Iterative:");
console.log(fibs(8)); 

console.log("Recursive:");
console.log(fibsRec(8)); 