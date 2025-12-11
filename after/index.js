const form = document.querySelector("form");
const input = document.querySelector("input");
const ul = document.querySelector("ul");


//저장된 목록을 불러오기
const saved = JSON.parse(localStorage.getItem("todos")) || [];

//로컬 스토리지에 저장하는 함수
function saveToLocal(text) {
    saved.push(text);
    localStorage.setItem("todos", JSON.stringify(saved));
}

//로컬스토리지에 삭제하는 함수
function removeFromLocal(text) {
    const index = saved.indexOf(text);
    if(index > -1) {
        saved.splice(index,1);
        localStorage.setItem("todos" , JSON.stringify(saved))
    }
}

function createItem(text) {
    const li = document.createElement("li");
    const deleteBtn = document.createElement("button");
    li.innerHTML =  input.text;
}




form.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log(input.value);

    //  
    if(input.value !== "") {
        const li = document.createElement("li");
        const deleteBtn = document.createElement("button")
        li.innerHTML = input.value;
        ul.appendChild(li);
        input.value = "";
        deleteBtn.textContent = "삭제"
        deleteBtn.classList.add('deleteBtn')
        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();    //이벤트 버블링 현상 막는 기능
            ul.removeChild(li);
            removeFromLocal(text)
        });
        li.appendChild(deleteBtn)
        ul.appendChild(li);
    }
});


saved.forEach((text) => {
    createItem(text);
})