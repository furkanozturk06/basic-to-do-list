var todoList = [];
var comdoList = [];
var remList = [];
var addButton = document.getElementById("add-button");
var todoInput = document.getElementById("todo-input");
var deleteAllButton = document.getElementById("delete-all");
var allTodos = document.getElementById("all-todos");
var deleteSButton = document.getElementById("delete-selected");

// ekleme ve silme işlevleri
addButton.addEventListener("click", add);
deleteAllButton.addEventListener("click", deleteAll);
deleteSButton.addEventListener("click", deleteS);

// filtreleme işlevleri
document.addEventListener('click', (e) => {
    if (e.target.className.split(' ')[0] == 'complete' || e.target.className.split(' ')[0] == 'ci') {
        completeTodo(e);
    }
    if (e.target.className.split(' ')[0] == 'delete' || e.target.className.split(' ')[0] == 'di') {
        deleteTodo(e)
    }
    if (e.target.id == "all") {
        viewAll();
    }
    if (e.target.id == "rem") {
        viewRemaining();
    }
    if (e.target.id == "com") {
        viewCompleted();
    }
});

// enter tuşu
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        add();
    }
});

// tarih ve saat bilgisini al
function getCurrentDateTime() {
    var date = new Date();
    return date.toLocaleString();
}

// tüm kalan, tamamlanan ve ana listeyi güncelle
function update() {
    comdoList = todoList.filter((ele) => {
        return ele.complete;
    });
    remList = todoList.filter((ele) => {
        return !ele.complete;
    });
    document.getElementById("r-count").innerText = todoList.length.toString();
    document.getElementById("c-count").innerText = comdoList.length.toString();
}

// taskleri ana listeye ekle
function add() {
    var value = todoInput.value;
    if (value === '') {
        alert("😮 Task cannot be empty!")
        return;
    }
    var dateTime = new Date().toLocaleString(); // tarih ve saat bilgisini al
    todoList.push({
        task: value,
        id: Date.now().toString(),
        complete: false,
        dateTime: dateTime // tarih ve saat bilgisini ekle
    });

    todoInput.value = "";
    update();
    addinmain(todoList);
}

// ana listeyi oluştur ve içeriği görüntüle
function addinmain(todoList) {
    allTodos.innerHTML = "";

    todoList.forEach(element => {
        var favoritedClass = element.favorite ? 'favorited' : ''; // favori butona .favorited sınıfını eklemek için koşul ekle
        var x = `<li id=${element.id} class="todo-item ${favoritedClass}">
            <div class="task-info">
                <p>${element.complete ? `<strike>${element.task}</strike>` : element.task}</p>
                <p class="date-time">${element.dateTime}</p> <!-- Tarih ve saat bilgisi -->
            </div>
            <div class="todo-actions">
                <button class="complete btn btn-success">
                    <i class="ci bx bx-check bx-sm"></i>
                </button>
                <button class="favorite btn btn-primary ${favoritedClass}">
                    <i class="fi bx bx-star bx-sm"></i>
                </button>
                <button class="edit btn btn-info"> 
                    <i class="ci bx bx-edit bx-sm"></i>
                </button>
                <button class="delete btn btn-error">
                    <i class="di bx bx-trash bx-sm"></i>
                </button>
            </div>
        </li>`;
        allTodos.innerHTML += x;
    });

    // düzenleme butonlarına işlevleri ekle
    var editButtons = document.querySelectorAll('.edit');
    editButtons.forEach(button => {
        button.addEventListener('click', enableEdit);
    });

    // favori butonlarına işlevleri ekle
    var favoriteButtons = document.querySelectorAll('.favorite');
    favoriteButtons.forEach(button => {
        button.addEventListener('click', toggleFavorite);
    });
}

// taskleri siler ve güncel listeyi sunar
function deleteTodo(e) {
    var deleted = e.target.parentElement.parentElement.getAttribute('id');
    todoList = todoList.filter((ele) => {
        return ele.id != deleted
    })

    update();
    addinmain(todoList);
}

// taskleri tamamlar ve güncel listeyi sunar
function completeTodo(e) {
    var completed = e.target.parentElement.parentElement.getAttribute('id');
    todoList.forEach((obj) => {
        if (obj.id == completed) {
            if (obj.complete == false) {
                obj.complete = true
                e.target.parentElement.parentElement.querySelector(".task-info").querySelector("p").classList.add("line");
            } else {
                obj.complete = false

                e.target.parentElement.parentElement.querySelector(".task-info").querySelector("p").classList.remove("line");
            }
        }
    })

    update();
    addinmain(todoList);
}

// tüm taskleri siler
function deleteAll(todo) {
    todoList = []
    update();
    addinmain(todoList);
}

// sadece tamamlanmış taskleri siler
function deleteS(todo) {
    todoList = todoList.filter((ele) => {
        return !ele.complete;
    })
    update();
    addinmain(todoList);
}

// filtreleme fonksiyonları
function viewCompleted() {
    addinmain(comdoList);
}

function viewRemaining() {
    addinmain(remList);
}

function viewAll() {
    addinmain(todoList);
}

// düzenleme kısmı
function enableEdit(e) {
    var taskId = e.target.parentElement.parentElement.getAttribute('id');
    var taskElement = document.getElementById(taskId);
    var taskContent = taskElement.querySelector('.task-info p');
    var taskText = taskContent.textContent;

    // düzenleme alanını oluştur
    var editField = document.createElement('input');
    editField.value = taskText;
    taskContent.innerHTML = ''; 

    taskContent.appendChild(editField);
    editField.focus(); 
    
    editField.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            var newTaskText = editField.value.trim();
            if (newTaskText !== '') {
                taskContent.textContent = newTaskText;
          
                updateTaskInList(taskId, newTaskText);
            } else {
                taskContent.textContent = taskText;
            }
            editField.remove(); 
        }
    });

    editField.addEventListener('blur', function() {
        var newTaskText = editField.value.trim();
        if (newTaskText !== '') {
            taskContent.textContent = newTaskText;
            updateTaskInList(taskId, newTaskText);
        } else {
            taskContent.textContent = taskText;
        }
        editField.remove(); 
    });
}

function updateTaskInList(taskId, newTaskText) {
    todoList.forEach(task => {
        if (task.id === taskId) {
            task.task = newTaskText;
        }
    });
}

function toggleFavorite(e) {
    var taskId = e.target.parentElement.parentElement.getAttribute('id');
    var taskIndex = todoList.findIndex(task => task.id === taskId);

    if (taskIndex !== -1) {
        var isFavorite = todoList[taskIndex].favorite; // mevcut favori durumunu al
        todoList[taskIndex].favorite = !isFavorite; // favori durumunu tersine çevir

        // favori notu üste taşıma
        if (!isFavorite) {
            var task = todoList.splice(taskIndex, 1)[0];
            todoList.unshift(task);
        }

        // güncellenmiş görev listesini ekrana yeniden yansıtma
        addinmain(todoList);

        // favori butonunun rengini değiştirme
        var button = e.target; // Butonu doğrudan seç
        if (isFavorite) {
            button.classList.remove('favorited');
        } else {
            button.classList.add('favorited');
        }
    }
}

// favorilenen notları en üste taşıma
function moveFavoriteToTop(taskId) {
    var taskIndex = todoList.findIndex(task => task.id === taskId);
    var task = todoList.splice(taskIndex, 1)[0];
    todoList.unshift(task);
}
