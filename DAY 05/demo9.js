// implement map()

function square(arr){
    let result = [];
    for (let i = 0; i < arr.length; i++){
        result[i] = arr[i] * arr[i];
    }
    return result;
}

let arr = [1, 2, 3, 4, 5];
let output = square(arr);
console.log(output);

