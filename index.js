import { kiszamolas,kiir } from "./fugg.js";
import { egymegold,ketmegold,nincsmegold } from "./teszteset.js";

const gomb=document.getElementById("szamolas")
gomb.addEventListener("click", function(a,b) {
    let aa = document.getElementById("A").value
    let cc = document.getElementById("C").value
    let hova = document.getElementById("hova")
    let bb =document.getElementById("B").value
    console.log(aa)
    let eredmeny =kiszamolas(parseFloat(aa), parseFloat(bb), parseFloat(cc))
    kiir(eredmeny,hova);
    
});
egymegold();
