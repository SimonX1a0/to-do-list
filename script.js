const addButton = document.querySelector(".add-button");
const textBar = document.querySelector(".text-bar");
const list = document.querySelector(".list");

function addItem(){
  const text = textBar.value.trim();

  if(text === ""){
    return;
  }

  const listItem = document.createElement("div");
  listItem.classList.add("list-item");

  listItem.innerHTML = `
  <div>
    <input type="checkbox" name="done" class="done">
    <span class="item-text">${text}</span>
  </div>
  <span class="del">del</span>
  `;

  list.appendChild(listItem);

  textBar.value = "";

  const del = listItem.querySelector(".del");
  del.addEventListener("click", ()=>listItem.remove());

  const check = listItem.querySelector(".done");
  check.addEventListener("change", checked);
}

function checked(){
  const itemText = this.nextElementSibling;
  itemText.classList.toggle("completed", this.checked);
  const parent = this.parentElement;
  parent.classList.toggle("opaque", this.checked);
}

addButton.addEventListener("click", addItem);
