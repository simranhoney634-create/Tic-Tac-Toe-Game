let boxes=document.querySelectorAll(".box");//its a node list not a element
let win=document.querySelector("#winner");
let turnX=true;//player X ,player O
const winpatterns=[
    [0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]
];
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnX===true){
            box.innerText="X";
            turnX=false;
        }else{
            box.innerText="O";
            turnX=true;
        }
        box.disabled=true;
        let msg="Lets start the game"
        msg=checkwinner();
        win.innerText="Congratulations \n"+msg;  
    });
    const checkwinner=()=>{
        for(pattern of winpatterns){
            let val1=boxes[pattern[0]].innerText;
            let val2=boxes[pattern[1]].innerText;
            let val3=boxes[pattern[2]].innerText;
            if(val1!=''&&val2!=''&&val3!=''){
                if(val1==="X"&&val2==="X"&&val3==="X"){
                    win.style.visibility="visible";
                    disable();
                    return("player X is winner");
                }else if (val1==="O"&&val2==="O"&&val3==="O") {
                    win.style.visibility="visible";
                    disable();
                    return(" player O is winner");   
                }
            }
        }
    }
    const disable=()=>{
        for(box of boxes){
            box.disabled=true;
        }
    }
});

