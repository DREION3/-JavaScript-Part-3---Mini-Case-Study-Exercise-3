const correctUsername ="";
const correctPassword ="";

const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("uname");
const passwordInput = document.getElementById("pwd");
const errorModal = document.querySelector(".modal");

if(errorModal){
    errorModal.computedStyleMap.display = "none"
}


//login form validation

if(loginForm){
    loginForm.addEventListener("submit",function(event){
        event.preventDefault();

        const username=usernameInput.value.trim()
        constpassword = passwordInput.value;
        
        if(username === ""|| password === "") {
            showModal();
            return
        }

        if(
            username === correctUsername &&
            password === correctPassword
        ){
            window.location.href = "index.html"
        }else{
            showModal();
        
        }

    });

}

//Modal mangaement/displaying error modol

function showModal(){
    if(errorModal){
        errorModal.computedStyleMap.display = "block";

    }
}

//hide error

function dismissModal(){
    if(errorModal){
        errorModal.style.display = "block"

    }

}

function dismissModal(){
    if(errorModal)[
        errorModal,style.display ="none"
    ]
    if(passwordInput){
        passwordInput.vaule = "";
        passwordInput , focus();
    }

}
window.dismissModal =dismissModal;


//Sidbar navigation 

const sidebar = document.querySelector(".nav-sidebar");
const toggleButton= document.querySelector(".btn-toggle-nav");
const sidebarLinks = documednt.querySelector('.nav-sidebar ul');


let sidebarlsOpen = false; 

if(sidebar && sidebarLinks && toggleButton){

    sidebar.style.width ='50px';
    sidebarLinks.style.opacity ="0"
    sidebarLinks.transition ="opacity 0.5s ease";

}

//function to open a
    if(!sidebar ||sidebarLinks||!toogleButton){
        return;

    }

    sidebarlsOpen =!sidebarlsOpen;

    if(sidebarlsOpen){
        sidebar.style.width ="272px"
        sidebarLinks.style.visibilty ="visible";
        requestAnimationFrame(function(){
            sidebarLinks.style.opacity ="1";
        })
        toggleButton.style.transform = "rotate(90deg)";
    }else{
        sidebar.style.width = "50px";
        sidebarLinks.style.opacity = "0";
        setTimeout(function() {
            if (!sidebarIsOpen) {
                sidebarLinks.style.visibility = "hidden";
            }
    },500);

    toggleButton.style.transform = "rotate(0deg)";
    }
    {
}

  window.toggleNav = toggleNav;