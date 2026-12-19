function showHideDiv(div){
    var x = document.getElementById(div);

    if(x.style.display == 'block'){
        x.style.display = 'none';
    } else {
        x.style.display = 'block';
    }

    return false;
}