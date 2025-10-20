const addButton = document.querySelector(".add-button");
const textBar = document.querySelector(".text-bar");
const list = document.querySelector(".list");

// Function that runs when "Add Item" is clicked
function addItem() {
  const text = textBar.value.trim(); // Get text from input, trim whitespace

  if (text === "") return; // stop if input is empty

  // Create a new list item element
  const listItem = document.createElement("div");
  listItem.classList.add("list-item");

  // Add the inner HTML of the new item
  listItem.innerHTML = `
    <div>
      <input type="checkbox" name="done" class="done">
      <span class="item-text">${text}</span>
    </div>
    <span class="del">del</span>
  `;

  // Append the new item to the list
  list.appendChild(listItem);

  // Clear the input box
  textBar.value = "";

  // Attach checkbox listener to the new checkbox
  const checkbox = listItem.querySelector(".done");
  checkbox.addEventListener("change", checked);

  // Attach delete button listener
  const delButton = listItem.querySelector(".del");
  delButton.addEventListener("click", () => listItem.remove());
}

// Reusable checkbox behavior
function checked() {
  const text = this.nextElementSibling;
  text.classList.toggle("completed", this.checked);
}

// Set up initial event listeners
addButton.addEventListener("click", addItem);

// Also allow pressing Enter to add item
textBar.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addItem();
  }
});

// Attach listeners to existing checkboxes
document.querySelectorAll(".done").forEach(cb => {
  cb.addEventListener("change", checked);
});