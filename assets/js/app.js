// alert("hello")
let cl = console.log;

const todoForm = document.getElementById("todoForm");
const subButton = document.getElementById("subButton");
const list = document.getElementById("list");
const todoInput = document.getElementById("todoInput");
const updateButton = document.getElementById("updateButton");

let todoArray = [
  {
    todoitem: "javascript",
    id: "101",
  },
  {
    todoitem: "DSA",
    id: "102",
  },
  {
    todoitem: "SASS",
    id: "103",
  },
];

function createtodo(arr) {
  let result = ``;
  arr.forEach((obj) => {
    result += `          <li class="list-group-item d-flex justify-content-between align-item-center" id="${obj.id}">
                            <strong>${obj.todoitem}</strong>
                            <div>
                                <i onclick="onEditHandler(this)" class="fas fa-edit fa-2x text-primary" role="button"></i>
                                <i class="fas fa-trash-alt fa-2x text-danger" role="button"></i>
                            </div>
                        </li>`;
  });
  list.innerHTML = result;
}

createtodo(todoArray);

function onsubmitHandler(eve) {
  eve.preventDefault();
  let todobj = {
    todoitem: todoInput.value,
    id: Date.now().toString(),
  };
  todoArray.push(todobj);
  todoForm.reset();

  let li = document.createElement("li");
  li.className =
    "list-group-item d-flex justify-content-between align-item-center";

  li.setAttribute("id", Date.now());
  li.innerHTML = `         <strong>${todobj.todoitem}</strong>
                             <div>
                                <i onclick="onEditHandler(this)" class="fas fa-edit fa-2x text-primary" role="button"></i>
                                <i class="fas fa-trash-alt fa-2x text-danger" role="button"></i>
                            </div>`;
  cl(li);
  list.append(li);
}
// cl(todoArray);

function onEditHandler(ele){
  let edit_id = ele.closest("li").id;
  updateButton.setAttribute("data-update-id", edit_id);

  let edit_obj = todoArray.find((ele) => ele.id === edit_id);
  cl(edit_obj);
  todoInput.value = edit_obj.todoitem;
  subButton.classList.add("d-none");
  updateButton.classList.remove("d-none");
}
  function onUpdatehandler() {
    let update_id = this.dataset.updateId;
    cl(update_id)

    const update_obj ={
                       todoitem:todoInput.value,
    }
    let update_index= todoArray.findIndex(el => el.id === update_id );
  // cl(update_index);

  todoArray[update_index]= update_obj;
  


    // database succesfully updated
  document.getElementById(update_id).querySelector("strong").innerText=todoInput.value;
  todoForm.reset();

  
   updateButton.classList.add("d-none");
   subButton.classList.remove("d-none");

}

todoForm.addEventListener("submit", onsubmitHandler);

updateButton.addEventListener("click", onUpdatehandler);
