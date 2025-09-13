// Tampilkan waktu sekarang
function updateTime() {
  document.getElementById("currentTime").innerText = new Date().toString();
}
setInterval(updateTime, 1000);

// Ambil data form
document.getElementById("messageForm").addEventListener("submit", function(e){
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const tanggal = document.getElementById("tanggal").value;
  const gender = document.querySelector("input[name='gender']:checked").value;
  const pesan = document.getElementById("pesan").value;

  document.getElementById("outNama").innerText = nama;
  document.getElementById("outTanggal").innerText = tanggal;
  document.getElementById("outGender").innerText = gender;
  document.getElementById("outPesan").innerText = pesan;
});