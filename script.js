document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("orderForm");
  const tableBody = document.getElementById("tableBody");
  const popup = document.getElementById("popup");
  const closePopup = document.getElementById("closePopup");

  // Ambil data dari localStorage
  let orders = JSON.parse(localStorage.getItem("orders")) || [];

  // Render tabel pertama kali
  updateTable();

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const nim = document.getElementById("nim").value.trim();
    const prodi = document.getElementById("prodi").value.trim();
    const matakuliah = document.getElementById("matakuliah").value;
    const jumlah = document.getElementById("jumlah").value;

    // VALIDASI FORM
    if (!nama || !nim || !prodi || !matakuliah || jumlah <= 0) {
      alert("Pastikan semua field diisi dengan benar!");
      return;
    }

    // Tambah pesanan baru
    const newOrder = { nama, nim, prodi, matakuliah, jumlah };
    orders.push(newOrder);
    saveOrders();
    updateTable();
    form.reset();
    showPopup();
  });

  function updateTable() {
    tableBody.innerHTML = "";
    orders.forEach((order, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td class="border p-2">${index + 1}</td>
        <td class="border p-2">${order.nama}</td>
        <td class="border p-2">${order.nim}</td>
        <td class="border p-2">${order.prodi}</td>
        <td class="border p-2">${order.matakuliah}</td>
        <td class="border p-2">${order.jumlah}</td>
        <td class="border p-2">
          <button onclick="deleteOrder(${index})" class="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition">Hapus</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  }

  // Simpan ke localStorage
  function saveOrders() {
    localStorage.setItem("orders", JSON.stringify(orders));
  }

  // Hapus data
  window.deleteOrder = (index) => {
    if (confirm("Apakah Anda yakin ingin menghapus pesanan ini?")) {
      orders.splice(index, 1);
      saveOrders();
      updateTable();
    }
  };

  // Tampilkan popup notifikasi
  function showPopup() {
    popup.classList.add("show");
    popup.classList.remove("hidden");
  }

  // Tutup popup notifikasi
  closePopup.addEventListener("click", () => {
    popup.classList.remove("show");
    popup.classList.add("hidden");
  });
});
