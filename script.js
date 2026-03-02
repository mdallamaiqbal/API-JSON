/* const result=fetch('https://jsonplaceholder.typicode.com/todos/1').then((response)=>response.json()).then(data=>console.log(data)) */

//console.log(result);

//step1->fetch hocce  promise kore data ase naki pending rakhe je response debe;
//step2->then response debe so seo pending rakbe;
//step3->then output paile ey function dhukai deba;

const loadData=()=>{
    fetch('https://jsonplaceholder.typicode.com/todos/1').then((response)=>response.json()).then(data=>console.log(data))
}

const loadPost=()=>{
    const url="https://jsonplaceholder.typicode.com/posts"
    fetch(url).then(res=>res.json())
              .then(json=>{
             console.log(json);//optional
             displayPost(json)})
}

const displayPost=(posts)=>{
    posts.forEach(post=>{
        console.log(post);
    })//data dekhar jonno forEach use korche
}