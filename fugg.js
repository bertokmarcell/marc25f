export function kiszamolas(A, B, C) {
    const diszkriminans =B * B - 4 * A*C;
    if(diszkriminans>0){
        const er1 = (-B + Math.sqrt(diszkriminans)) / (2 * A);
        const er2 = (-B - Math.sqrt(diszkriminans)) / (2 * A);
        return{x1:er1,
                x2:er2
        }
    }else if(diszkriminans==0){

        const x=-B/(2*A)
        return{x1:x,
                x2:x};
    }else{
        return{x1:"nincs megoldas",
                x2:"nincs megoldas"

    }
}
}
export function kiir(adat,szuloelem){
    szuloelem.innerHTML=`
    <p>${adat.x1}=</p>
    <p>${adat.x2}=</p>`;
}
