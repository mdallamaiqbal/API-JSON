/* const result=fetch('https://jsonplaceholder.typicode.com/todos/1').then((response)=>response.json()).then(data=>console.log(data)) */

//console.log(result);

//step1->fetch hocce  promise kore data ase naki pending rakhe je response debe;
//step2->then response debe so seo pending rakbe;
//step3->then output paile ey function dhukai deba;

const loadData=()=>{
    fetch('https://jsonplaceholder.typicode.com/todos/1').then((response)=>response.json()).then(data=>console.log(data))
}

//const display = (posts) => {
    /* <==Better version we can use forEach loop  however it is just one line of code==> */
   // posts.forEach(post => console.log(post));
    /* <=============for loop we can use================> */
    //     for(let i=0; i<posts.length; i++){
    //         console.log(posts[i]);
    //     }
    /* <=============for of loop we can use================> */
    // for(const post of posts){
    //         console.log(post);
    //     }
    /* <=============while loop we can use================> */
    //     let i=0;
    //     while(i<posts.length){
    //         console.log(posts[i]);
    //         i++
    //     }
//}