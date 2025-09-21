function alert(){
    let body = document.getElementsByTagName("body")[0];
    let bgcolor=body.style.backgroundColor;
    if(bgcolor==="skyblue"){
        body.style.backgroundColor="lightblue";
    }
    else{
        body.style.backgroundColor="skyblue";
    }
} 