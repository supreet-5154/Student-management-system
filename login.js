function login(){

    let username=document.getElementById("username").value;

    let password=document.getElementById("password").value;

    if(username==""){

        document.getElementById("message").innerHTML="Enter Username";

        return;
    }

    if(password==""){

        document.getElementById("message").innerHTML="Enter Password";

        return;
    }

    if(password.length<6){

        document.getElementById("message").innerHTML="Password must contain at least 6 characters";

        return;
    }

    document.getElementById("message").style.color="green";

    document.getElementById("message").innerHTML="Login Successful";
}