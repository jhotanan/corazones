const messages = [
    "Me gusta mucho la forma de como me miras ❤️",
    "Me gusta mucho tu cabello 🥰",
    "Amo tu voz 💘",
    "Amo como eres 💞 ",
    "Cada gesto tuya me fascina 🤭",
    "Tu mirada me atrapa 😍",
    "Tu risa es mi musia🌹",
    "Contigo es mejor✨",
    "Me pierdo en tu mirada 💖",
    "Me facina tu esencia 🥰",
];

function createTextBubble(){
    const bubble = document.createElement("div");
    bubble.className="text-bubble";
    bubble.innerText=messages[Math.floor(Math.random()* messages.length)];

    const left = Math.random()*80+10;
    const top = Math.random()*80+10;

    bubble.style.position="absolute";
    bubble.style.left=left+"vw";
    bubble.style.top=top+"vh";

    const container=document.getElementById("bubbles-text");
    container.appendChild(bubble);

    setTimeout(() => {
        const rect=bubble.getBoundingClientRect();

        if(rect.right>window.innerWidth){
            const newLeft=window.innerWidth-rect.width-10;
            bubble.style.left=newLeft+"px";
        }

        if(rect.bottom >window.innerHeight){
            const newTop =window.innerHeight-rect.height-10;
            bubble.style.top=newTop+"px";
        }

        if (rect.top<0){
            bubble.style.left="10px";
        }

        if(rect.top<0){
            bubble.style.top="10px";
        }
        
    }, 10);

    setTimeout(() => {
       bubble.remove(); 
    }, 8000);
}

setInterval(createTextBubble,500);