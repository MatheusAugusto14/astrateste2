// Passo 1
const planets=[
{name:"Júpiter",v:5},{name:"Marte",v:4},{name:"Mercúrio",v:1},
{name:"Netuno",v:8},{name:"Saturno",v:6},{name:"Terra",v:3},
{name:"Urano",v:7},{name:"Vênus",v:2}
];
let sel=[];
const pDiv=document.getElementById("planets");
planets.sort((a,b)=>a.name.localeCompare(b.name)).forEach(p=>{
let b=document.createElement("button");
b.innerText=p.name;
b.onclick=()=>{
if(sel.includes(p)){
sel=sel.filter(x=>x!==p);
b.classList.remove("active");
}else if(sel.length<3){
sel.push(p);
b.classList.add("active");
}
updateCode();
};
pDiv.appendChild(b);
});
function updateCode(){
document.getElementById("code").innerText=sel.map(p=>p.v).join("");
}
function clearPlanets(){
sel=[];
document.querySelectorAll("#planets button").forEach(b=>b.classList.remove("active"));
updateCode();
}

// Passo 2
const books={
A:["The Musica Universalis","The Black Veil","The Moon Directive"],
B:["Ash and Bones","Echoes of Andromeda","The Unknownable Void"],
C:["Pyramids of Cynodia","Silence at Singularity","Witchlight Codex"]
};
const bDiv=document.getElementById("books");
let counts={A:0,B:0,C:0};
Object.keys(books).forEach(k=>{
let title=document.createElement("h3");
title.innerText="Estante "+k;
bDiv.appendChild(title);
books[k].forEach(name=>{
let b=document.createElement("button");
b.innerText=name;
b.onclick=()=>{
b.classList.toggle("active");
counts[k]+=b.classList.contains("active")?1:-1;
document.getElementById("aCount").innerText=counts.A;
document.getElementById("bCount").innerText=counts.B;
document.getElementById("cCount").innerText=counts.C;
};
bDiv.appendChild(b);
});
});

// Passo 3
const dDiv=document.getElementById("directions");
["Marte","Netuno","Saturno"].forEach(p=>{
let row=document.createElement("div");
row.innerHTML=p+": ";
["NE","SE","SW","NW"].forEach(d=>{
let b=document.createElement("button");
b.innerText=d;
b.onclick=()=>{
row.querySelectorAll("button").forEach(x=>x.classList.remove("active"));
b.classList.add("active");
};
row.appendChild(b);
});
dDiv.appendChild(row);
});

// Passo 4
const symDiv=document.getElementById("symbols");
let sy=[1,2,3,4,5,6], selSy=[];
sy.forEach(n=>{
let img=document.createElement("img");
img.src="images/symbol"+n+".png";
img.style.width="60px";
img.style.margin="5px";
img.onclick=()=>{
if(selSy.includes(n))return;
if(selSy.length<5){
selSy.push(n);
img.style.border="3px solid #00bcd4";
calcHidden();
}
};
symDiv.appendChild(img);
});
function calcHidden(){
let h=sy.find(x=>!selSy.includes(x));
document.getElementById("hidden").innerText=h||"";
}
