let keranjang = [];
let totalSemua = 0;

function updateHarga(){

  let bunga =
    document.getElementById("namaBarang");

  let harga = bunga.value;

  document.getElementById("hargaBarang").value =
    "Rp " + parseInt(harga).toLocaleString("id-ID");
}

function tambahKeranjang(){

  let bunga =
    document.getElementById("namaBarang");

  let nama =
    bunga.options[bunga.selectedIndex].text;

  let harga =
    parseInt(bunga.value);

  let jumlah =
    parseInt(document.getElementById("jumlahBeli").value);

  if(isNaN(harga) || isNaN(jumlah)){
    alert("Pilih bunga dan isi jumlah!");
    return;
  }

  let total = harga * jumlah;

  keranjang.push({
    nama,
    harga,
    jumlah,
    total
  });

  tampilkanKeranjang();
}

function tampilkanKeranjang(){

  let isi =
    document.getElementById("isiKeranjang");

  isi.innerHTML = "";

  totalSemua = 0;

  keranjang.forEach((item)=>{

    totalSemua += item.total;

    isi.innerHTML += `
      <tr>
        <td>${item.nama}</td>
        <td>Rp ${item.harga.toLocaleString("id-ID")}</td>
        <td>${item.jumlah}</td>
        <td>Rp ${item.total.toLocaleString("id-ID")}</td>
      </tr>
    `;
  });

  document.getElementById("grandTotal").innerHTML =
    "Total : Rp " +
    totalSemua.toLocaleString("id-ID");
}

function hitungKembalian(){

  let bayar =
    parseInt(document.getElementById("uangBayar").value);

  if(isNaN(bayar)){
    return;
  }

  let kembali = bayar - totalSemua;

  document.getElementById("kembalian").value =
    "Rp " + kembali.toLocaleString("id-ID");
}

function buatStruk(){

  let namaPembeli =
    document.getElementById("namaPembeli").value;

  let bayar =
    parseInt(document.getElementById("uangBayar").value);

  let kembali = bayar - totalSemua;

  let detail = "";

  keranjang.forEach((item)=>{

    detail += `
      <p>
        ${item.nama} (${item.jumlah})
        = Rp ${item.total.toLocaleString("id-ID")}
      </p>
    `;
  });

  document.getElementById("tanggal").innerHTML =
    "Tanggal : " +
    new Date().toLocaleString("id-ID");

  document.getElementById("namaStruk").innerHTML =
    "Pembeli : " + namaPembeli;

  document.getElementById("detailStruk").innerHTML =
    detail;

  document.getElementById("totalStruk").innerHTML =
    "Total : Rp " +
    totalSemua.toLocaleString("id-ID");

  document.getElementById("bayarStruk").innerHTML =
    "Bayar : Rp " +
    bayar.toLocaleString("id-ID");

  document.getElementById("kembaliStruk").innerHTML =
    "Kembalian : Rp " +
    kembali.toLocaleString("id-ID");

  document.getElementById("struk").style.display =
    "block";
}