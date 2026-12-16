
const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");

addBtn.addEventListener("click", function () {

    const taskText = taskInput.value.trim();          // trim() se input ke starting or ending spaces remove ho jate hai

    if (taskText.trim() === "") {          // agar input empty hai to task add nahi hoga
        return;
    }

    const li = document.createElement("li");          // createElement() se naya list item create kiya

    const deleteBtn = document.createElement("button");          // task delete karne ke liye button create kiya
    deleteBtn.textContent = "Delete";

    li.textContent = taskText;          // list item me task text or delete button add kiya
    li.appendChild(deleteBtn);

    taskList.appendChild(li);          // naye task ko task list ke andar add kiya

    taskInput.value = "";          // isse task add hone ke baad input box clear ho jata hai

    taskInput.focus();          // isse task add hone ke baad cursor wapas input box me aa jata hai
});


taskList.addEventListener("click", function(event) {          // parent element par ek listener se multiple Delete buttons handle kar sakte hai

    if (event.target.textContent === "Delete") {          // event.target se pata chalta hai ki kis element par click hua
        event.target.parentElement.remove();              // parentElement se us task ka list item select karke remove karna
    }

});
