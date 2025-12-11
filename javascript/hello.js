function vote(){
    var name=document.getElementById("name").ariaValueMax;
    var name=document.getElementById("age").ariaValueMax;
    var par=document.getElementById("par").ariaValueMax
    if (age=>18){
    alert(' you are eligible to vote but still you are childuuuuu ');
    par.innerHTML("eligible to vote")
}
else{
    alert(' Childuuuuuuuuu');
    par.innerHTML("childuuuu")
}
}