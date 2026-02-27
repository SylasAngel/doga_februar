
const foo = (a,b, callback) => {
 const c = 1;
 if(a>10 && b>10){
    const result = 0
    return {result }
 }
 if(a>=0&& a<=10 && b>=0&& b<=10){
    const result = callback(a,b)+1;
    return { result }
 }
}
const result = foo("1", "2", (szam1, szam2) => {return szam1+szam2});
console.log(result.result);
console.log(result.er)