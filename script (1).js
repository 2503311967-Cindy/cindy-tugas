function hitungRadius(){

    let radius = parseFloat(document.getElementById("radius").value);

    let phi;

    if(radius % 7 == 0){
        phi = 22 / 7;
    }else{
        phi = 3.14;
    }

    let luas = phi * radius * radius;

    document.getElementById("hasil").innerHTML =
    "Luas Lingkaran = " + luas;
}


function hitungDiameter(){

    let diameter = parseFloat(document.getElementById("diameter").value);

    let phi;

    if(diameter % 7 == 0){
        phi = 22 / 7;
    }else{
        phi = 3.14;
    }

    let radius = diameter / 2;

    let luas = phi * radius * radius;

    document.getElementById("hasil").innerHTML =
    "Luas Lingkaran = " + luas;
}