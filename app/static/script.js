

const btn = document.getElementById("nav-buttonID");
console.log("button", btn)
const box = document.getElementById("project-list");

btn.addEventListener("click", () => {
    box.classList.toggle("expanded");
});



const mailbutton = document.querySelector(".mailbutton");
const mailpopup = document.querySelector(".mail-popup");
mailbutton.addEventListener("click", () => {
    mailpopup.classList.toggle("mail-popup");
});


const textPopupDiv = document.querySelectorAll(".textPopup");
textPopupDiv.forEach((div) => {

    var rect = div.getBoundingClientRect();
    
    div.addEventListener("click", (e) => {
        const text = div.getAttribute("data-text");
        const textPopupDiv = document.querySelector("." + text);

        e.stopPropagation();       
        textPopupDiv.classList.toggle("show");

        document.addEventListener("click", (e) => {
        if (!textPopupDiv.contains(e.target)) {   
            textPopupDiv.classList.remove("show");
        }
        });

        textPopupDiv.style.top = (rect.bottom + 20) + "px";
        textPopupDiv.style.left = rect.left + "px";
    });
});

