function checkPassword(){

    let password =
        document.getElementById("password").value;

    let score = 0;

    let suggestions = [];

    if(password.length >= 8){
        score++;
    }else{
        suggestions.push("Use at least 8 characters");
    }

    if(/[A-Z]/.test(password)){
        score++;
    }else{
        suggestions.push("Add uppercase letters");
    }

    if(/[a-z]/.test(password)){
        score++;
    }else{
        suggestions.push("Add lowercase letters");
    }

    if(/[0-9]/.test(password)){
        score++;
    }else{
        suggestions.push("Add numbers");
    }

    if(/[!@#$%^&*]/.test(password)){
        score++;
    }else{
        suggestions.push("Add special characters");
    }

    let result = "";

    if(score <= 2){
        result = "Weak";
    }
    else if(score <= 4){
        result = "Medium";
    }
    else{
        result = "Strong";
    }

    document.getElementById("strength").innerHTML =
        "Password Strength: " + result;

    let list = "";

    suggestions.forEach(function(item){
        list += "<li>" + item + "</li>";
    });

    document.getElementById("suggestions").innerHTML = list;
}