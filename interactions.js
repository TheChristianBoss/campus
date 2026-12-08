// Recipe page: show or hide a cooking tip.
const tipButton = document.querySelector("#tip-button");
const cookingTip = document.querySelector("#cooking-tip");

if (tipButton && cookingTip) {
  tipButton.addEventListener('click', () => {
    cookingTip.hidden = !cookingTip.hidden;
    tipButton.textContent = cookingTip.hidden ? "Show cooking tip" : "Hide cooking tip";
    tipButton.setAttribute("aria-expanded", String(!cookingTip.hidden));
  });
}

// Recipe page: add and remove shopping list items.
const shoppingForm = document.querySelector("#shopping-form");
const shoppingInput = document.querySelector("#shopping-input");
const shoppingList = document.querySelector("#shopping-list");
const shoppingError = document.querySelector("#shopping-error");
const shoppingStatus = document.querySelector("#shopping-status");

if (shoppingForm) {
  shoppingInput.addEventListener('input', () => {
    const hasText = shoppingInput.value.trim() !== "";
    shoppingInput.classList.toggle("has-text", hasText);
    if (hasText) {
      shoppingError.hidden = true;
      shoppingInput.removeAttribute("aria-invalid");
    }
  });

  function updateShoppingStatus(message) {
    const count = shoppingList.children.length;
    shoppingList.hidden = count === 0;
    shoppingStatus.textContent = message + (count === 0
      ? " Your shopping list is empty."
      : " " + count + (count === 1 ? " item" : " items") + " in your list.");
  }

  shoppingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const ingredient = shoppingInput.value.trim();

    if (!ingredient) {
      shoppingError.textContent = "Please enter an ingredient.";
      shoppingError.hidden = false;
      shoppingInput.setAttribute("aria-invalid", "true");
      shoppingInput.focus();
      return;
    }

    const listItem = document.createElement("li");
    const itemText = document.createElement("span");
    const removeButton = document.createElement("button");

    itemText.textContent = ingredient;
    removeButton.type = "button";
    removeButton.className = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", "Remove " + ingredient);

    removeButton.addEventListener('click', () => {
      listItem.remove();
      updateShoppingStatus("Removed " + ingredient + ".");
      shoppingInput.focus();
    });

    listItem.appendChild(itemText);
    listItem.appendChild(removeButton);
    shoppingList.appendChild(listItem);

    shoppingInput.value = "";
    shoppingInput.classList.remove("has-text");
    shoppingError.hidden = true;
    shoppingInput.removeAttribute("aria-invalid");
    updateShoppingStatus("Added " + ingredient + ".");
    shoppingInput.focus();
  });

  document.querySelector("#recipe-tools").hidden = false;
}
