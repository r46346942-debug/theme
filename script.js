const themeBtn = document.getElementById("themeBtn");

// Page load par saved theme check karo
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️ Light Mode";
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme", "dark");
        themeBtn.textContent = "☀️ Light Mode";
    }else{
        localStorage.setItem("theme", "light");
        themeBtn.textContent = "🌙 Dark Mode";
    }

});