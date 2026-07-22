let option = document.getElementById("option")
let menu = document.getElementById("menu")

menu.addEventListener("click", () => {
    option.classList.toggle("active")
    if(option.classList.contains("active")) {
        menu.src = "close_icon.svg"
    } else {
        menu.src = "menu_icon.svg"
    }
})