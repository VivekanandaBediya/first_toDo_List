const textArea = document.querySelector(".textarea")
const button = document.querySelector(".buttoninput")
const todolist = document.querySelector(".todolist")
console.log(todolist)

button.addEventListener("click",addToDoListItem);

function addToDoListItem(){
    const div = document.createElement("div")
    todolist.classList.add("todolist")
    const p = document.createElement("p")
    p.innerHTML = textArea.value;
    p.classList.add("item")


    if(textArea.value == ""){
        return;
    }

    div.appendChild(p)
    console.log(div)

    const deleteButton = document.createElement("button")
    div.appendChild(deleteButton)
    deleteButton.innerHTML = '<i class="fa-solid fa-trash-can-arrow-up"></i>';
    deleteButton.classList.add("deleteButton")

    todolist.appendChild(div)
    textArea.value="";


    deleteButton.addEventListener("click",deleteItem)

    function deleteItem(e){
    const item = e.target;

    if(item.classList[1] === "fa-trash-can-arrow-up" || item.parentNode.classList[0] === "deleteButton"){
        const parent = item.parentNode.parentNode;
        parent.remove()
    }
    }
}
