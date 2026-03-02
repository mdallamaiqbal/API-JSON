const loadTodo=()=>{
    const url="https://jsonplaceholder.typicode.com/todos"
    fetch(url).then(res=>res.json()).then(data=>displayTodo(data)
    )
}
const displayTodo=(todo)=>{
    const todoContainer=document.getElementById('todo-container');
    todoContainer.innerHTML="";
    todo.forEach(Todo=>{
     const todoCard=document.createElement('div');
      todoCard.innerHTML=`
       <div class="todo-card"> 
       <p>${Todo.completed ===true ? `<i class="fa-solid fa-square-check"></i>` : `<i class="fa-regular fa-square-check"></i>`}
       </p>
        <h4>${Todo.title}</h4>
       </div>
      `
      todoContainer.appendChild(todoCard)
    })
}
loadTodo()