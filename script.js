// Boxes Color Change Func

const boxes = Array.from(document.getElementsByClassName("box"));
boxes.forEach(box => {
    box.addEventListener("click", function(){
        const bg = this.dataset.color;
        const txt = this.dataset.text;
        this.style.backgroundColor = bg;
        this.style.color=txt;
}); 
});

// Heading name Appear Section Func
const heading = document.getElementById("heading");
const input = document.getElementById("textinput");
const greet = document.getElementById("greetbtn");

greetbtn.addEventListener("click", function(){
    const name = input.value;
    if (name === ""){
        heading.textContent = "Hello";
   } else {
    heading.textContent = "Hello, " + name;
   }

});

//Enter Key Func

input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        greetbtn.click();   // button ko programmatically click karna
    }
});
