let boxes = document.querySelectorAll(".box");
let fi = "X"; 
let grow = false;
let winX = 0;
let winO = 0;
let bordeArray = [
   "0", "1","2"
   ,"3","4","5",
    "6","7","8"
];
let instranctions_header = document.querySelector(".instranctions_header")
boxes.forEach(box => {
        box.addEventListener("click",function(e){

                if(grow){
                    return
                }
            for (let i = 0; i < bordeArray.length; i++) {
                if(bordeArray[i] == box.getAttribute("value")){

                    bordeArray.splice(i,1,fi)
                    
                    box.innerHTML = fi
                    getWin()
                    if(fi == "X"){
                                fi = "O"
                                instranctions_header.innerHTML = fi +" turn"
                    }else{
                                fi = "X"
                                instranctions_header.innerHTML = fi +" turn"
                    }
                }
            }
            // if(box.classList.contains("active")!== true){
            //     box.classList.add("active")
            //     if(fi == "x"){
            //         fi = "O"
            //     }else{
            //         fi = "x"
            //     }
            //     box.innerHTML=fi
            // }
            
        })
});
function getWin(){
    if
    (
        (bordeArray[0] == bordeArray[1] && bordeArray[1] == bordeArray[2])||(bordeArray[3] == bordeArray[4] && bordeArray[4] == bordeArray[5])||
        (bordeArray[6] == bordeArray[7] && bordeArray[7] == bordeArray[8])||(bordeArray[0] == bordeArray[3] && bordeArray[3] == bordeArray[6])||
        (bordeArray[1] == bordeArray[4] && bordeArray[4] == bordeArray[7])||(bordeArray[2] == bordeArray[5] && bordeArray[5] == bordeArray[8])||
        (bordeArray[0] == bordeArray[4] && bordeArray[4] == bordeArray[8])||(bordeArray[2] == bordeArray[4] && bordeArray[4] == bordeArray[6])
    )
        
        {
            let winer =  fi == "O" ? "O" : "X" ;
            grow = true 
            alert( winer +"win")
            if(winer == "X"){
                winX += 1;
                document.querySelector(".winX").innerHTML= winX;
            }else{
                winO+= 1;
                document.querySelector(".winO").innerHTML= winO;

            }
            
        }

        let drow = true;
        for (let i = 0; i < bordeArray.length; i++) {
            if(bordeArray[i] !== "O" && bordeArray[i] !== "X"){
                drow = false   
            }           
        }

        if(drow){
            grow = true
            alert("drow")
        }


    }
    

let button = document.getElementById("button");
button.addEventListener("click",function(){
    getReset()
})
function getReset(){
    grow = false;
    for (let i = 0; i < bordeArray.length; i++) {
        fi="X";
        // bordeArray[i]= i;
        bordeArray[i]= boxes[i].getAttribute("value");

        boxes[i].innerHTML="";
        instranctions_header.innerHTML = fi +" turn"
    }
}