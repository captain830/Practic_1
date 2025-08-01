const decreasebtn = document.getElementById("decreasebtn");
const resetbtn = document.getElementById("resetbtn");
const increasebtn = document.getElementById("increasebtn");
const content = document.getElementById("content");
let count = 0;

decreasebtn.onclick = function() {
    count--;
    content.textContent = count;
}

resetbtn.onclick = function() {
    count= 0;
    content.textContent = count;
}

increasebtn.onclick = function () {
    count++;
    content.textContent = count;
}