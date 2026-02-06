let boxes =document.querySelectorAll(".box");
let reset = document.querySelector(".reset");
let newgame = document.querySelector(".new-game");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg"); 

let turnO = true;//player X, playes O

const winpatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

let count = 0;
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (box.innerText === "") {
            if (turnO) {
                box.innerText = "O";
                box.style.color = "#1e90ff"; 
            } else {
                box.innerText = "X";
                box.style.color = "#e63946";
            }

            turnO = !turnO;
            count++;
            checkWin();
        }
    });
});

const showMessage = (winner)=>{
    msgcontainer.classList.remove("hide");
    msg.innerText = `Player ${winner} wins!`;
}

const checkWin = () => {
    for (let pattern of winpatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {
            showMessage(pos1);
            disableBoxes();
            return;
        }
    }

    if (count === 9) {
        msgcontainer.classList.remove("hide");
        msg.innerText = "Game Draw!";
};

newgame.addEventListener("click",()=>{
    msgcontainer.classList.add("hide");
    boxes.forEach((box)=>{
        box.innerText = "";
    });
    turnO = true;
    count = 0;
});

reset.addEventListener("click",()=>{
    boxes.forEach((box)=>{
        box.innerText = "";
    });
    turnO = true;
    count = 0;
});}
