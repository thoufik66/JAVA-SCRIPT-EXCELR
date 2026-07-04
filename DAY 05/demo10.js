function findeEven(arr){
    let newArr=[];
        for(let i=0;i<arr.length;i++){
            if(arr[i]%2==0){
                newArr.push(arr[i]);
            }
        }
        return newArr;
}
 let arr=[1,2,3,4,5];
 let newArr=findeEven(arr);
 console.log(newArr);