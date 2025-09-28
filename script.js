// Get references to input elements
const ssidInput = document.getElementById("ssid");
const passwordInput = document.getElementById("password");
const encryptionSelect = document.getElementById("encryption");
const canvas = document.getElementById("qrcode");

// Function to generate and update the QR code
function updateQR() {
  // Get values from inputs and trim whitespace
  const ssid = ssidInput.value.trim();
  const password = passwordInput.value.trim();
  const encryption = encryptionSelect.value;

  // Build the Wi-Fi QR code string based on encryption type
  let qrData = `WIFI:T:${encryption};S:${ssid};P:${password};;`;
  if (encryption === "nopass") {
    qrData = `WIFI:T:nopass;S:${ssid};;`;
  }

  // Render the QR code on the canvas
  QRCode.toCanvas(
    canvas,
    qrData,
    {
      width: 256,
      margin: 2,
    },
    function (error) {
      if (error) console.error(error);
    }
  );
}

// Automatically update QR code when user types or changes encryption
ssidInput.addEventListener("input", updateQR);
passwordInput.addEventListener("input", updateQR);
encryptionSelect.addEventListener("change", updateQR);

// Initial QR code render on page load
updateQR();

// Print the page when "Print" button is clicked
document.getElementById("print").addEventListener("click", () => {
  window.print();
});
