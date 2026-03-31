const teks = `happy birthday kaylaaa,tanggal ini tanggal kamu dilahirin,hari dimana orang tua kamu bahagia punya kamu.semoga di umur kamu yang ke 16 ini sekolah kamu makin rajin,pinterr,selalu semangat dan ceriaa. 
dan juga impian impian kamu cita cita kamu tercapai... 
semoga kamu juga bisa bahagiain ortu kamu dengan yang kamu impikan. 
pokoknya buat anak ke 1 ini harus semangattt yaa jangan nyerahh apalagi kamu mau jadi atlet. 
sama magang nya jugaa dilancarkan yaaa... 
sehat selaluu kayla.

From yusufmmi_`
const elementTarget = document.getElementById("typing-box");
let i = 0;
const kecepatan = 100;

function mulaiNgetik() {
    if (i <teks.length) {
        if (teks.charAt(i) === "\n") {
            elementTarget.innerHTML += "<br>";
        } else {
            elementTarget.innerHTML += teks.charAt(i)
        }
        i++;
        setTimeout(mulaiNgetik, kecepatan);
    }
}

function startEverything() {
    document.getElementById('overlay').style.display = 'none';
    const audio = document.getElementById('soundHappy');
    audio.play().catch(error => {
        console.log("audio gagal di putar karena : ", error);
    });

    mulaiNgetik();
}