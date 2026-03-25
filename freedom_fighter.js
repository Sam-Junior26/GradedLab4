
let main = document.getElementById("pics");
let favorites = document.getElementById("favorites");
let actions = document.getElementById("actions");
let counter = document.getElementById("counter");

let allPics = document.querySelectorAll(".mandela");

let totalImages = allPics.length - 1;

updateCounter();

allPics.forEach((img, index) => {
    img.style.width = "150px";
    img.style.height = "150px";
    img.style.objectFit = "cover";
    img.title = img.alt;

    img.dataset.originalIndex = index;
});

function updateCounter(){
    let remaining = main.querySelectorAll(".mandela").length;
    counter.textContent = `Remaining images: ${remaining} / ${totalImages}`;
}

main.addEventListener("click", function(e){
    if(e.target.classList.contains("mandela")){
        let img = e.target;

        img.style.border = "3px solid green";

        favorites.appendChild(img);

        let li = document.createElement("li");
        li.textContent = `Moved ${img.src.split("/").pop()} to favorites`;
        actions.appendChild(li);

        updateCounter();
    }
});

favorites.addEventListener("click", function(e){
    if(e.target.classList.contains("mandela")){
        let img = e.target;

        img.style.border = "none";

        let originalIndex = parseInt(img.dataset.originalIndex);
        let children = Array.from(main.children);
        let inserted = false;

        for(let i = 0; i < children.length; i++){
            let childIndex = parseInt(children[i].dataset.originalIndex);
            if(childIndex > originalIndex){
                main.insertBefore(img, children[i]);
                inserted = true;
                break;
            }
        }

        if(!inserted){
            main.appendChild(img);
        }

        let li = document.createElement("li");
        li.textContent = `Reverted ${img.src.split("/").pop()} back to the main list`;
        actions.appendChild(li);

        updateCounter();
    }
});

/*allPics.forEach(function(mandela){
    mandela.addEventListener("click", function(){
        document.body.style.background = "green"
    })
})

allPics.forEach(img => {
    img.style.width = "150px";
    img.style.height = "150px";
    img.style.objectFit = "cover";
});*/




/*for(let i = 0; i < allPics.length; i++){
    allPics[i].addEventListener("click", function(){
        allPics[i].remove();
        favorites.appendChild(allPics[i])
        let li = document.createElement("li")
        li.textContent = `Moved mandela${i + 1}.jpg to favorites`;
        actions.appendChild(li)
    })
}

let allFav = document.querySelectorAll("#favorites img")
for(let i = 0; i < allFav.length; i++){
    allFav[i].addEventListener("click", function(){
        allFav[i].remove();
        main.appendChild(allFav[i])
        let li = document.createElement("li")
        li.textContent = `Reverted mandela${i + 1}.jpg back to the main list`;
        actions.appendChild(li)
    })
}*/

/*allPics.forEach(element => {
    element.addEventListener("click", function(){
        element.remove();
        favorites.appendChild(element)
        let li = document.createElement("li");
        li.textContent = 
    })
});*/