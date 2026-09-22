
let form = document.getElementById("form");
if(form){
form.addEventListener("submit", function(event){
    event.preventDefault();

    let username=document.getElementById("username").value;
    let email= document.getElementById("email").value;
    let password= document.getElementById("password").value;
    let password2=document.getElementById("password2").value;

    if(username==""){
        alert("please enter your ussername");
        return;
    }

    if(email===""){
        alert("Please enter your email");
        return;
    }
    if(password.length<8){
        alert("Password must contain at least 8 characters");
        return;
    }
    if(password !== password2){
        alert("Password do not match");
        return;
    }
    alert("Registration Successful!");
    window.location.href="service.html";
}
);
}

function togglePassword(){
    let password = document.getElementById("password");
    let eyeIcon= document.getElementById("eyeIcon");

    if(password.type === "password"){
        password.type="text";
        eyeIcon.setAttribute("name","eye-outline");
    }

    else{
    password.type="password";
    eyeIcon.setAttribute("name","eye-outline");
    }
}
function togglePassword2(){
    let password2 = document.getElementById("password2");
    let eyeIcon2 = document.getElementById("eyeIcon2");

    if(password2.type === "password"){
        password2.type = "text";
        eyeIcon2.setAttribute("name" ,"eye-off-outline");
    }
    else{
        password2.type="password";
        eyeIcon2.setAttribute("name",eye-outline);
    }
}
let loginForm= document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit", function(event){
    event.preventDefault();

    let email= document.getElementById("loginEmail").value;
    let password= document.getElementById("loginPassword").value;
   

    if(email ===  ""|| password === ""){
        alert("Please nter email and password");
        return;
    }
    if(password.length<8){
        alert("Password must contain at least 8 characters");
        return;
    }
    alert("Login successful!");

    window.location.href ="service.html";

}
);
}
let buttons = document.querySelectorAll(".about-buttons a");

buttons.forEach(function(button){
    button.addEventListner("click",function(){
        console.log("About page button clicked");

    });
});
let reviewCards = document.querySelectorAll(".review-card");
reviewCards.forEach(function(card){
    card.addEventListner("click",function(){
        card.style.transform="scale(1.02)";

        setTimeout(function(){
            card.style.transform= "scale(1)";

        }, 200);

    });
});

let contactForm= document.getElementById("contactForm");
if(contactForm){
    contactForm.addEventListner("submit",function(event){
        event.preventDefault();

        let name=document.getElementById("contactName").value.trim();
        let subject=document.getElementById("subject").value.trim();
        let phone=document.getElementById("phone").value.trim();
        let email=document.getElementById("contactEmail").value.trim();
        let message=document.getElementById("message").value.trim();

        if(name===""){
            alert("please enter your name");
            return;
        }
        if(subject===""){
            alert("Please enter the subject");
            return;
        }
        if(phone===""){
            alert("Please enter your phone number");
            return;
        }
        if (message === "") {
            alert("Please enter your message");
            return;
        }
        alert("Message submitted successfully!");
        contactForm.reset();
    
    }
);
}




