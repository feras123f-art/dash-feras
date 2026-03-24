


let messagescontainer = document.getElementById('messages-container');
let messagesarea = document.getElementById('messages-area');

messagescontainer.addEventListener('click',function(){
    messagesarea.style.display = messagesarea.style.display === "block" ? "none" : "block";
    
});







        const messageIcon = document.querySelector(".fa-envelope");
const messagesDropdown = document.querySelector(".messages-dropdown");

messageIcon.addEventListener("click", function(e){
    e.stopPropagation();
    messagesDropdown.classList.toggle("active");
});

document.addEventListener("click", function(){
    messagesDropdown.classList.remove("active");
});