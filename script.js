
let form = document.getElementById("form");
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

function togglePassword(){
    let password = document.getElementById("password");
    let eyeIcon= document.getElementById("eyeIcon");

    if(password.type === "password"){
        password.type="text";
        eyeIcon.setAttribute("name","eye-outline");
    }
}
function togglePassword2(){
    let password2 = document.getElementById("password2");
    let eyeIcon2 = document.getElementById("eyeIcon");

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

loginForm.addEventListener("submit", function(event){
    event.preventDefault();

    let email= document.getElementById("loginEmail").value;
    let password= document.getElementById("loginPassword").value;
    let remember= document.getElementById("rememberMe").checked;

    if(email ===  ""|| password === ""){
        alert("Please nter email and password");
        return;
    }
    if(password.length<8){
        alert("Password must contain at least 8 characters");
        return;
    }
    alert("Login successful!");

    if(remember){
        localStorage.setItem("savedEmail",email);
        alert("Login successful! Email saved.");
    }
    else{
        localStorage.removeItem("savedEmail");
        alert("Login successful!");
    }

    window.location.href ="service.html";

}
);




