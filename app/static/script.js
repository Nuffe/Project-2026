

const btn = document.getElementById("nav-buttonID");
console.log("button", btn)
const box = document.getElementById("project-list");

btn.addEventListener("click", () => {
    box.classList.toggle("expanded");
});