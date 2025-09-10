document.getElementById('laporanForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const statusDiv = document.getElementById('status');
    
    // GANTIKAN URL INI DENGAN URL APPS SCRIPT ANDA
    const scriptURL = 'https://script.google.com/macros/s/AKfycbz5kBHeboVrA63HTTOLpkczJFEZ88H-H6U4ay6yaQYdIxdGUNQjeW5TkbDpElD-Ur8dug/exec';
    
    statusDiv.textContent = 'Menghantar laporan...';
    
    fetch(scriptURL, { method: 'POST', body: formData })
      .then(response => response.json())
      .then(data => {
        if (data.result === 'success') {
          statusDiv.innerHTML = 'Laporan berjaya dihantar! <br> <a href="' + data.pdfUrl + '" download="Laporan_Warden.pdf">Klik di sini untuk muat turun PDF</a>';
          form.reset(); // Reset borang selepas berjaya
        } else {
          statusDiv.textContent = 'Gagal menghantar laporan: ' + data.error;
        }
      })
      .catch(error => {
        console.error('Error!', error.message);
        statusDiv.textContent = 'Terdapat ralat semasa menghantar laporan.';
      });
});