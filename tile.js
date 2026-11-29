let tiles=document.querySelectorAll(".tile");
let winc=document.querySelector(".wincont");
let retry=document.querySelector(".retry");
let cont=document.querySelector(".game");
let newGame=document.querySelector(".new");
//console.log(winc)
//console.log(tile);
    let count=0;
    let flag=0;
let clicked=[];
tiles.forEach((tilee)=>{


tilee.addEventListener("click",()=>{

    tilee.style.fontSize="36px";
    tilee.disabled=true;
    clicked.push(tilee);
     count++;
    console.log(count);
    if(count===2){
        tiles.forEach((tilee)=>{
            tilee.disabled=true;
        });
       

        setTimeout(()=>{
       


            clicked.forEach((b)=>{
            b.style.fontSize="0";

            })
            tiles.forEach((tilee)=>{
                tilee.disabled=false;
            });
    if(clicked[0].textContent===clicked[1].textContent){
        flag++;
        console.log("flag:",flag);

        console.log("ji");
        if(flag===8){
        console.log("hi1");
    winner();
        console.log("hi2");
}

    clicked.forEach((b)=>{
    b.style.fontSize="36px";
    b.disabled=true;


    });

    
    };

            count=0;
            clicked=[];
        },1000);
    }
    

    })

    
});
let winner=()=>{
    console.log("hi");
    winc.classList.remove("hidee");

}
retry.addEventListener("click",()=>{
    winc.classList.add("hidee");
    tiles.forEach((tilee)=>{
        tilee.style.fontSize="0";
    });
    
});
let shuffle=()=>{
    const t=Array.from(tiles);
    for(let i=t.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [t[i],t[j]]=[t[j],t[i]];
    }
    t.forEach(tiles=>cont.appendChild(tiles));



}
newGame.addEventListener("click",()=>{
    tiles.forEach((tilee)=>{

    tilee.style.fontSize="0";
    });
    shuffle();

});



