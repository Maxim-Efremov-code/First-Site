let check = true;

const button = document.getElementById("btn");
const text = document.getElementById("text");

button.addEventListener("click", function() {
    if (check)
    {
        text.textContent = "Привет, Мир!";
        button.textContent = "Стереть";
        check = false;
    }
    else
    {
        text.textContent = "";
        button.textContent = "Нажми на кнопку";
        check = true;
    }
    
});