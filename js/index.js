const projects = [
    {
        id: "p01",
        title:"Jogo do Click",
        image:"https://tse3.mm.bing.net/th/id/OIP.7GUialKx3tR4RRhtVdsIYQHaGs?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
        description:"Jogo do click",
        url:"./projects/projeto01/Jogo02/html/index.html"
    },
    {   
        id:"p02",
        title:"projeto 02",
        image:"",
        description:"",
        url:""
    },
    {   
        id:"p03",
        title:"projeto 03",
        image:"",
        description:"",
        url:""
    }
]

function openProject(url){
    const iframe = document.getElementById("project-frame");
    if(!iframe) return;

    iframe.src = url || "";
    iframe.scrollIntoView({behavior:"smooth", block: "start"});
}

function createProjectCard(p){
    const card = document.createElement("article");

    card.className = "image-card";
    card.setAttribute("data-project-id", p.id);
    card.setAttribute("tabindex", "0");

    card.innerHTML = `
        <h2>${p.title}</h2>
        <img src="${p.image}" alt="${p.title}">
        <h3>${p.description}</h3>
    `;

    card.addEventListener("click", () => openProject(p.url));

    return card;
}

function renderProject(list){

    const grid = document.getElementById("cards");

    if(!grid) return;

    grid.innerHTML="";

    for(let i = 0; i < list.length; i++){
        grid.appendChild(createProjectCard(list[i]));
    }
}

document.addEventListener("DOMContentLoaded", () => {
    renderProject(projects);
})

document.getElementById("close-btn").addEventListener("click", () =>{
    window.location.href="#projects";
})