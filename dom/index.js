const todoContainer= document.getElementById('todo-container')

const inputElement =document.createElement('input')
todoContainer.appendChild(inputElement)


const todoButton= document.createElement('button')
todoButton.innerHTML= 'Add Todo'
todoContainer.appendChild(todoButton)
todoButton.classList.add('todo-button')

const todos= document.getElementById('todos')





todoButton.addEventListener('click', function() {
    const inputValue= inputElement.value
    const todoDiv = document.createElement('div')

    todoDiv.innerHTML = inputValue
    todos.appendChild(todoDiv)

    const todorow=document.createElement('div')

    const deleteButton= document.createElement('button')
    deleteButton.innerHTML= 'x'
    todorow.style.display='flex'
    todorow.style.gap='10px'

    todorow.appendChild(todoDiv)
    todorow.appendChild(deleteButton)
    todos.appendChild(todorow)

    deleteButton.addEventListener('click', function() {
        todorow.remove()
    })
 
     

    

})


// const deleteButton= document.createElement('delete')
// deleteButton.innerHTML= 'x'
// todos.appendChild(deleteButton)
// deleteButton.classList.add('Delete-button')
