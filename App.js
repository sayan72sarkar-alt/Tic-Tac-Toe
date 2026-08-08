let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset");
let newBtn=document.querySelectorAll("#new");
let btn=document.querySelector("#new");
let btn2=document.querySelector("#reset");
let msg=document.querySelector("#msg");
const Sound=new Audio("mixkit-message-pop-alert-2354.mp3");
const bSound=new Audio("button.wav");
const wSound=new Audio("win.wav");

let turnO=true;
const winPatterns=[
          [0,1,2],
          [3,4,5],
          [6,7,8],
          [0,3,6],
          [1,4,7],
          [2,5,8],
          [0,4,8],
          [2,4,6]
];
const clickSound=()=>{
     Sound.currentTime=0;
     Sound.play();
}
const buttonSound=()=>{
     console.log("clicked");
    bSound.currentTime=0;
    bSound.play();
}
const winSound=()=>{
     wSound.currentTime=0;
     wSound.play();
}

const reset=()=>{
          turnO=true;
          enableBoxes();
          msg.classList.add("hide");
          boxes.forEach((box)=>{
               box.classList.remove("x");
          })
           buttonSound();

};

boxes.forEach((box)=>{
          box.addEventListener("click",()=>{
                    if(turnO==true){
                              box.innerText="X";
                              turnO=false;
                              box.classList.add("x");
                              clickSound();

                    }
                    else{
                              box.innerText="O";
                              turnO=true;
                              clickSound();
                    }
                    box.disabled=true;
                    
                    checkWinner();
          })

})
const enableBoxes=()=>{
           for(let box of boxes){
                    box.disabled=false;
                    box.innerText="";
          }
}

const disableBoxes=()=>{
          for(let box of boxes){
                    box.disabled=true;
          }
}

const showWinner=(winner)=>{
          msg.innerText=`CONGRATULATIONS, WINNER IS ${winner} `;
          msg.classList.remove("hide");
          disableBoxes();
          winSound();

};
const draw=()=>{
     msg.innerText=`Match Draw!!`;
     msg.classList.remove("hide");
     disableBoxes();
     winSound();

}

const checkWinner=()=>{
          for(let pattern of winPatterns){

                    let pos1Val=boxes[pattern[0]].innerText;
                    let pos2Val=boxes[pattern[1]].innerText;
                    let pos3Val=boxes[pattern[2]].innerText;

           if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
                    if(pos1Val==pos2Val && pos2Val==pos3Val){
                                 console.log(pos1Val);
                                 showWinner(pos1Val);
                                 return;
                                 

                    }
               }

     }
     let filledBoxes = 0;

boxes.forEach((box) => {
    if (box.innerText != "") {
        filledBoxes++;
    }
});

if (filledBoxes === 9) {
    draw();
}

boxes.disabled=true;
};

btn2.addEventListener("click",reset);
btn.addEventListener("click",reset);

         





 