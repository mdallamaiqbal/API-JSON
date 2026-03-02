const loadPost = () => {
    const url = "https://jsonplaceholder.typicode.com/posts"
    fetch(url).then(res => res.json()).then(eusha => display(eusha))
}
//array of object
const display = (posts) => {
    //1. get the container
    const postContainer=document.getElementById('post-container');
    postContainer.innerHTML="";// for empty 
    posts.forEach(post =>{
        //2. create html Element
       const postCard=document.createElement('div');
       postCard.innerHTML=`
       <div class="post-card">
        <h2>${post.title}</h2>
        <p>${post.body}</p>
      </div>
       `
       //3. add li into container append child
       postContainer.appendChild(postCard)
    });
}
loadPost()