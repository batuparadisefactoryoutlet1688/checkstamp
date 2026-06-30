// ======================================
// GALAXY PASSPORT
// CHECK STAMP
// ======================================

const passport =
localStorage.getItem("passport");

if(!passport){

    location.href="index.html";

}

const memberInfo =
document.getElementById(
"memberInfo"
);

async function loadMember(){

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

            alert(
            "Passport tidak ditemukan."
            );

            localStorage.removeItem(
            "passport"
            );

            location.href=
            "index.html";

            return;

        }

        showMember(data);

        showStamp(data);

    }

    catch(err){

        console.log(err);

        alert(
        "Gagal terhubung ke server."
        );

    }

}

// ======================================
// MEMBER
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
        document.getElementById(
            "stamp"+i
        );

        if(!stamp){
            continue;
        }

        if(Number(data["stamp"+i])===1){

            stamp.style.display="block";

        }else{

            stamp.style.display="none";

        }

    }

}

// ======================================
// REFRESH POSISI PAS SETELAH DATA MASUK
// ======================================

function redraw(){

    if(typeof refreshLayout==="function"){

        refreshLayout();

    }

}
// ======================================
// START
// ======================================

window.addEventListener(

    "load",

    function(){

        redraw();

        loadMember();

    }

);

// ======================================
// RESPONSIVE
// ======================================

window.addEventListener(

    "resize",

    function(){

        redraw();

    }

);