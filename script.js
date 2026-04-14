window.addEventListener("DOMContentLoaded", function() {


    // 2 vazifa
let masofa = +prompt("Necha kilometr?: ")

for (i = 0; i <=masofa; i +=2){
    if ( masofa > 0 && masofa <= 5){
        console.log(`${i}- har km 3000 sum`)
    }
    else  if ( masofa > 6 && masofa <= 20){
        console.log(`${i}- har km 2500 sum`)
    }
    else {
          console.log(`${i}- har km  2000 sum `  )
    }
}


// 3 vazifa


for (i = 1; i <=50; i +=4){
    let harorat = +prompt(`${i}-  Dala harorati  `)
    if ( harorat > 35 ){
        console.log(`${i}- "Maksimal bosim"  Joyak sugorilmoqda`)
    }
    else  if ( harorat > 25 && harorat <= 35){
        console.log(`${i}- "Urtacha bosim "  Joyak sugorilmoqda` )
    }
    else {
          console.log(`${i}- "Tejamkor"   Joyak sugorilmoqda`  )
    }
}



// 4 vazifa




for (i = 1; i <=100; i +=3){
    let yosh = +prompt(`${i}-  Necha yoshsiz   `)
    if ( yosh <= 7 ){
        console.log(`${i}- Bepul`)
    }
    else  if ( yosh > 7 && yosh <= 18){
        console.log(`${i}- Chegirma 50% yarim narx` )
    }
    
    else {
        console.log(`${i}- Tuliq narx 50 000 sum` )
 
    }
   
}


})