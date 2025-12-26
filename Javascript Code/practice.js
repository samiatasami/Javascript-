function checkAccess(age,isVIP,name){
    if(age<18) {
        return(`Sorry, ${name} You're too young`);
    }
    else if(age>=18 && isVIP){
        return(`Welcome to the VIP, ${name}`); 
    }
    else if(age>=18 && !isVIP){
        return(`Welcome to the club, ${name}`);
    }
}

console.log(checkAccess(16, true, "Sami"));  
// Should output: "Sorry Sami, you are too young."

console.log(checkAccess(25, true, "Sami"));  
// Should output: "Welcome to the VIP section, Sami!"

console.log(checkAccess(30, false, "Sami")); 
// Should output: "Enjoy the party, Sami!"