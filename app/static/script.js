


const btn = document.getElementById("nav-buttonID");
console.log("button", btn)
const box = document.getElementById("project-list");

btn.addEventListener("click", () => {
    box.classList.toggle("expanded");
});



const mailbutton = document.querySelector(".mailbutton");
const mailpopup = document.querySelector(".mail-popup");
if(mailbutton){
    mailbutton.addEventListener("click", () => {
    mailpopup.classList.toggle("mail-popup");
});
}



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

        textPopupDiv.style.top = (e.clientY + 50) + "px";
        textPopupDiv.style.left = (e.clientX) + "px";
    });
});


//// API fetch ////

const fetchbutton = document.getElementById("fetch_get")
const fetch_text = document.getElementById("fetch_result")

async function getData() {
    const param = new URLSearchParams({text: "Carl", age: 33});
    const url = `http://localhost:8000/?${param}`;


    try {
        const response = await fetch(url, {
            method:"GET"
        });
        if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        fetch_text.innerHTML = result.message
        console.log(result);
    } catch (error) {
        console.error(error.message);
    }
}
fetchbutton.addEventListener("click", getData);



const postButton = document.getElementById("fetch_post")
const fetch_post_text = document.getElementById("fetch_post_result")

async function sendData() {
    const url = "http://localhost:8000/request";
    try {
    const response = await fetch(url, {
        method:"POST",
         headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({    
            "name": "Carl   ",
            "description": "TEST request",
        }),
    });

    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    fetch_text.innerHTML = result.message
    console.log(result);
  } catch (error) {
    console.error(error.message);
  }
}
postButton.addEventListener("click", sendData)


const file_form = document.getElementById("upload-form")
const input = document.getElementById("file_input")


async function send_file(event) {
    event.preventDefault();
    const input_files = input.files;
    const form_data = new FormData() //Why form data?
    for (const file of input_files){
        form_data.append("files", file)
    }

    const url = "http://localhost:8000/uploadfile";
    try{
        const response = await fetch(url, {
            method: "POST",
            body: form_data
        })

        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json();
        fetch_text.innerHTML = result.message
        console.log("RESULT:", result);
        sessionStorage.setItem("fileSearch_id", result["Session iD"] )

    } catch (error) {
        console.error(error.message)
    }
}

file_form.addEventListener("submit", send_file)

