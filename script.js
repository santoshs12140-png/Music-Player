const songs = [

{
title:"God Mode",
artist:"Sai Abhyankkar",
src:"God Mode.mp3"
},

{
title:"Verappa",
artist:"Sai Abhyankkar",
src:"Verappa - Extended.mp3"
},

{
title:"Naanga naalu peru",
artist:"Sai Abhyankkar",
src:"Naanga Naalu Peru.mp3"
}

];

let index=0;

const audio=document.getElementById("audio");
const title=document.getElementById("title");
const artist=document.getElementById("artist");
const play=document.getElementById("play");
const progress=document.getElementById("progress");
const current=document.getElementById("current");
const duration=document.getElementById("duration");
const volume=document.getElementById("volume");
const playlist=document.getElementById("playlist");

function loadSong(i){

title.innerHTML=songs[i].title;
artist.innerHTML=songs[i].artist;
audio.src=songs[i].src;

}

loadSong(index);

function playPause(){

if(audio.paused){

audio.play();
play.innerHTML="⏸";

}
else{

audio.pause();
play.innerHTML="▶";

}

}

function nextSong(){

index++;

if(index>=songs.length)
index=0;

loadSong(index);
audio.play();
play.innerHTML="⏸";

}

function prevSong(){

index--;

if(index<0)
index=songs.length-1;

loadSong(index);
audio.play();
play.innerHTML="⏸";

}

audio.addEventListener("timeupdate",()=>{

progress.max=audio.duration;

progress.value=audio.currentTime;

current.innerHTML=format(audio.currentTime);

duration.innerHTML=format(audio.duration);

});

progress.oninput=()=>{

audio.currentTime=progress.value;

}

volume.oninput=()=>{

audio.volume=volume.value;

}

audio.onended=()=>{

nextSong();

}

function format(time){

let min=Math.floor(time/60)||0;
let sec=Math.floor(time%60)||0;

if(sec<10)
sec="0"+sec;

return min+":"+sec;

}

songs.forEach((song,i)=>{

let li=document.createElement("li");

li.innerHTML=song.title+" - "+song.artist;

li.onclick=()=>{

index=i;
loadSong(index);
audio.play();
play.innerHTML="⏸";

};

playlist.appendChild(li);

});