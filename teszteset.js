import { kiszamolas,kiir } from "./fugg.js";



export function proba(aa,bb,cc){
    const gomb=document.getElementById("szamolas")
    gomb.addEventListener("click", function(a,b) {
    let eredmeny =kiszamolas(parseFloat(aa.value), parseFloat(bb.value), parseFloat(cc.value))
    console.log(eredmeny.x1,eredmeny.x2)
    
});
}
export function egymegold(){
    proba(1,2,3)
}
export function ketmegold(){
    proba(1,2,3)
}
export function nincsmegold(){
    proba(1,2,3)
}
export function mindnulla(){
    proba(0,0,0)
}
