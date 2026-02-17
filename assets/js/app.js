let cl = console.log;


let todocontainer = document.getElementById('todocontainer');
let todoItem = document.getElementById('todoItem');
let todoform = document.getElementById('todoform');
const submitebtn = document.getElementById('submitebtn');
const updatebtn = document.getElementById('updatebtn');



function sweetalert(message, icon) {
    Swal.fire({
        text: message,
        icon: icon,
        timer: 3000
    });

}

let arr = [
    {
        todoItem: "css",
        todoId: "123456"
    },
    {
        todoItem: "html",
        todoId: "654321"
    }
]

function createList(arr) {
    let result = `  <ul class="list-group">`

    arr.forEach(c => {
        result += `<li id="${c.todoId}" class="list-group-item justify-content-between align-items-center d-flex">
                                <strong>${c.todoItem}</strong>
                                <div>
                                    <i onclick="onEditbtn(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                                    <i onclick="onRemovebtn(this)" class="fa-solid fa-trash-can fa-2x text-danger"></i>
                                </div>
                            </li>`
    });
    result += `</ul>`
    todocontainer.innerHTML = result;
}

//add

function onaddtodo(eve) {
    eve.preventDefault()

    let obj = {
        todoItem: todoItem.value,
        todoId: Date.now().toString()

    }

    todoform.reset()
    arr.push(obj)

    let li = document.createElement('li');
    li.id = obj.todoId;
    li.className = `list-group-item justify-content-between align-items-center d-flex`
    li.innerHTML = ` <strong>${obj.todoItem}</strong>
                                <div>
                                      <i onclick="onEditbtn(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                                    <i onclick="onRemovebtn(this)" class="fa-solid fa-trash-can fa-2x text-danger"></i>
                                 </div>`

    let ul = document.querySelector('ul');
    ul.prepend(li);

    sweetalert(`The todoItem ${obj.todoItem} is added successfully!!!`, `success`)
}

//remove 
function onRemovebtn(eve) {
    let REMOVE_ID = eve.closest('li').id;
    let getConform = confirm('are you sure you want to delete this item')

    if (getConform) {
        let getIndex = arr.findIndex(c => c.todoId === REMOVE_ID)
        let item = arr.splice(getIndex, 1)
        eve.closest('li').remove()

        sweetalert(`The todoItem ${item[0].todoItem} is deleted successfully!!!`, 'error')
    }


}

//edit
let EDIT_ID;
function onEditbtn(eve) {
    EDIT_ID = eve.closest('li').id;
    let EDIT_OBJ = arr.find(c => c.todoId === EDIT_ID)

    todoItem.value = EDIT_OBJ.todoItem;
    submitebtn.classList.add('d-none');
    updatebtn.classList.remove('d-none');
}

//update
function onUpdatebtn(eve) {
    let UPDATE_OBJ = {
        todoItem: todoItem.value,
        todoId: EDIT_ID
    }

    todoform.reset();

    let getIndex = arr.findIndex(c => c.todoId === EDIT_ID);
    arr[getIndex] = UPDATE_OBJ;
    updatebtn.classList.add('d-none');
    submitebtn.classList.remove('d-none');

    let li = document.getElementById(EDIT_ID).firstElementChild;
    li.innerHTML = UPDATE_OBJ.todoItem;

    sweetalert(`The todoItem ${UPDATE_OBJ.todoItem} is updated successfully!!!`,'success')
}


createList(arr);
todoform.addEventListener('submit', onaddtodo);
updatebtn.addEventListener('click', onUpdatebtn);
















