let expectedText = document.getElementById("expected");
let actualText = document.getElementById("actual");
let result = document.getElementById("result");
let diffResult = document.createElement("ol");
let p = document.createElement("p");

document.getElementById("compare-btn").addEventListener("click", function(){

    diffResult.innerHTML = "";
    result.innerHTML= "";
    p.innerHTML = "";
    
    let expectedList = expectedText.value.trim().split("\n");
    let actualList = actualText.value.trim().split("\n");

    if(expectedList == "" || actualList == ""){
        alert("Please enter text in expected and actual text areas");
        return;
    }

    let isDifferent = false;
    for(let i = 0; i < expectedList.length; i++){
        if(expectedList[i] !== actualList[i]){
            let li = document.createElement("li");
            li.innerHTML = `Line ${i + 1}:<br> <:${expectedList[i]}<br> >:${actualList[i]}`;
            diffResult.appendChild(li)
            isDifferent = true;
        }
    }

    diffResult.className = "change";
    
    if(expectedList.length != actualList.length){
        let li = document.createElement("li");
        li.textContent = `Lengths differ: <${expectedList.length}, >${actualList.length}`;
        diffResult.appendChild(li)
        isDifferent = true;
    }

    if(!isDifferent){
        result.className = "nochange";
        let li =document.createElement("li")
        li.textContent="No differences found"
        result.appendChild(li)
    }
    else{
        p.innerHTML = "Texts are different"
        document.body.appendChild(p)
    }

    document.body.appendChild(diffResult)
});

document.getElementById("clear-btn").addEventListener("click", function(){
    expectedText.value = "";
    actualText.value = "";
    diffResult.innerHTML = "";
    result.innerHTML= "";
    p.innerHTML = "";
})