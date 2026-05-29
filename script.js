// === 1. menangkap elemen html ===
const tombolMotivasi = document.querySelector("#btn-motivasi");
const teksKutipan = document.querySelector("#teks-kutipan");
const teksPenulis = document.querySelector("#teks-penulis");

// === 2. Inisiasi ===
const urlAPI = "https://dummyjson.com/quotes/random";

// === 3. event ===
tombolMotivasi.addEventListener("click",() => {
    teksKutipan.innerHTML = "Menunggu server...";
    teksPenulis.innerHTML = "-";

    fetch(urlAPI)
    .then(dataRespon => dataRespon.json())
    .then(dataHasil => {
        // console.log(dataHasil);
        teksKutipan.innerHTML = dataHasil.quote;
        teksPenulis.innerHTML = "- " + dataHasil.author;
    })
})