document.querySelectorAll(".btn-order").forEach((button) => {
  button.addEventListener("click", () => {
    const itemName = button.getAttribute("data-item");
    const itemInput = document.getElementById("selectedItem");
    itemInput.value = itemName;
    document.getElementById("dat-hang").scrollIntoView({ behavior: "smooth" });
    itemInput.focus();
  });
});
