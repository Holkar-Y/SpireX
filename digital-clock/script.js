function updateTime(){
    let now = new Date();

    let hour=now.getHours();
    let min=now.getMinutes();
    let sec=now.getSeconds();

    if(hour<10) String(hour).padStart(2,"0");
    if(min<10) min="0"+min;
    if(sec <10) sec ="0"+sec;

    let time=`${hour}:${min}:${sec}`

    document.querySelector("#time").textContent=time;
}
setInterval(updateTime,1000);
updateTime();