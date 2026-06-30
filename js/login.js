async function login(){

    const passport =
    document.getElementById("passport")
    .value
    .trim();

    if(passport==""){

        alert("Masukkan Nomor Passport");

        document.getElementById("passport")
        .focus();

        return;

    }

    const btn =
    document.getElementById("btnCheck");

    const msg =
    document.getElementById("message");

    btn.disabled = true;

    btn.innerHTML = "MENCARI...";

    msg.innerHTML = "";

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

            msg.innerHTML =
            "❌ Nomor Passport tidak ditemukan.";

            btn.disabled = false;
            btn.innerHTML = "CEK STAMP";

            return;

        }

        localStorage.setItem(
            "passport",
            passport
        );

        location.href =
        "check.html";

    }

    catch(err){

        console.log(err);

        msg.innerHTML =
        "❌ Gagal terhubung ke server.";

        btn.disabled = false;

        btn.innerHTML =
        "CEK STAMP";

    }

}

document.addEventListener(
"DOMContentLoaded",
function(){

    const input =
    document.getElementById("passport");

    input.focus();

    input.addEventListener(
    "keypress",
    function(e){

        if(e.key==="Enter"){

            login();

        }

    });

    document
    .getElementById("btnCheck")
    .addEventListener(
        "click",
        login
    );

});