// ======================================
// GALAXY PASSPORT
// GESER NOMOR PASSPORT (ADMIN VIEW)
// ======================================

const memberInfo =
document.getElementById("memberInfo");

const passportInput =
document.getElementById("passportInput");

const prevBtn =
document.getElementById("prevBtn");

const nextBtn =
document.getElementById("nextBtn");

const passportArea =
document.getElementById("passportArea");

// Nomor awal (bisa diubah lewat ?start=1001 di URL, default 1001)
const params = new URLSearchParams(location.search);

let currentPassport =
Number(params.get("start")) || 1001;

passportInput.value = currentPassport;

let isLoading = false;

// ======================================
// AMBIL DATA MEMBER DARI SERVER
// ======================================

async function loadMember(passport){

    if(isLoading) return;

    isLoading = true;

    memberInfo.style.opacity = ".4";

    memberInfo.innerHTML = "Mencari passport " + passport + " ...";

    hideAllStamps();

    try{

        const res =
        await fetch(

            API_URL +

            "?action=search&passport=" +

            encodeURIComponent(passport)

        );

        const data =
        await res.json();

        if(!data.success){

            memberInfo.innerHTML =

            "<b>Passport :</b> " + passport +
            "<br>❌ Tidak ditemukan";

            memberInfo.style.opacity = "1";

            isLoading = false;

            return;

        }

        showMember(data);
        showStamp(data);

        memberInfo.style.opacity = "1";

    }

    catch(err){

        console.log(err);

        memberInfo.innerHTML =
        "❌ Gagal terhubung ke server.";

        memberInfo.style.opacity = "1";

    }

    isLoading = false;

}

// ======================================
// TAMPILKAN INFO MEMBER
// ======================================

function showMember(data){

    memberInfo.innerHTML=

    "<b>Passport :</b> "

    + data.passport +

    "<br>"

    +

    "<b>Nama :</b> "

    + data.nama;

}

// ======================================
// TAMPILKAN STAMP
// ======================================

function showStamp(data){

    for(let i=1;i<=8;i++){

        const stamp =
        document.getElementById("stamp"+i);

        if(!stamp) continue;

        if(Number(data["stamp"+i])===1){

            stamp.style.display="block";

        }else{

            stamp.style.display="none";

        }

    }

}

function hideAllStamps(){

    for(let i=1;i<=8;i++){

        const stamp =
        document.getElementById("stamp"+i);

        if(stamp) stamp.style.display = "none";

    }

}

// ======================================
// PINDAH NOMOR PASSPORT
// ======================================

function goTo(passport){

    currentPassport = passport;

    passportInput.value = currentPassport;

    // Update url biar bisa di-refresh / share tanpa hilang posisi
    const url = new URL(location.href);
    url.searchParams.set("start", currentPassport);
    history.replaceState(null,"",url);

    loadMember(currentPassport);

}

function next(){
    goTo(currentPassport + 1);
}

function prev(){
    goTo(currentPassport - 1);
}

// ======================================
// TOMBOL
// ======================================

nextBtn.addEventListener("click", next);
prevBtn.addEventListener("click", prev);

// ======================================
// INPUT LANGSUNG (ketik lalu Enter)
// ======================================

passportInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        const val = Number(passportInput.value);

        if(!isNaN(val) && val > 0){

            goTo(val);

        }

    }

});

// ======================================
// KEYBOARD PANAH (desktop)
// ======================================

document.addEventListener("keydown", function(e){

    if(document.activeElement === passportInput) return;

    if(e.key === "ArrowRight") next();
    if(e.key === "ArrowLeft") prev();

});

// ======================================
// GESER / SWIPE (HP)
// ======================================

let touchStartX = 0;

passportArea.addEventListener("touchstart", function(e){

    touchStartX = e.changedTouches[0].screenX;

});

passportArea.addEventListener("touchend", function(e){

    const touchEndX = e.changedTouches[0].screenX;

    const diff = touchEndX - touchStartX;

    const minSwipe = 50;

    if(diff > minSwipe){

        prev(); // geser ke kanan = nomor sebelumnya

    }
    else if(diff < -minSwipe){

        next(); // geser ke kiri = nomor berikutnya

    }

});

// ======================================
// START
// ======================================

window.addEventListener("load", function(){

    loadMember(currentPassport);

});
