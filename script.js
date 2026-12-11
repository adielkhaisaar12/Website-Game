(function () {
  var form = document.getElementById("formKontak");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var nama = document.getElementById("nama").value.trim();
    var email = document.getElementById("email").value.trim();
    var pesan = document.getElementById("pesan").value.trim();
    var errNama = document.getElementById("errNama");
    var errEmail = document.getElementById("errEmail");
    var errPesan = document.getElementById("errPesan");
    var hasilForm = document.getElementById("hasilForm");
    var valid = true;

    errNama.textContent = "";
    errEmail.textContent = "";
    errPesan.textContent = "";
    hasilForm.innerHTML = "";

    if (nama === "") {
      errNama.textContent = "Nama wajib diisi.";
      valid = false;
    }

    if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
      errEmail.textContent = "Email tidak valid (contoh: nama@gmail.com).";
      valid = false;
    }

    if (pesan.length < 10) {
      errPesan.textContent = "Pesan minimal 10 karakter.";
      valid = false;
    }

    if (!valid) return;

    var kotakHasil = document.createElement("div");
    kotakHasil.className = "sukses";
    kotakHasil.style.marginTop = "14px";
    kotakHasil.style.padding = "12px 14px";
    kotakHasil.style.borderRadius = "6px";

    var pNama = document.createElement("p");
    pNama.innerHTML = "<strong>Nama:</strong> " + nama;

    var pEmail = document.createElement("p");
    pEmail.innerHTML = "<strong>Gmail / Email:</strong> " + email;

    var pPesan = document.createElement("p");
    pPesan.innerHTML = "<strong>Pesan:</strong> " + pesan;

    kotakHasil.appendChild(pNama);
    kotakHasil.appendChild(pEmail);
    kotakHasil.appendChild(pPesan);

    hasilForm.appendChild(kotakHasil);
    form.reset();
  });
})();