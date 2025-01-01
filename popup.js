document.addEventListener('DOMContentLoaded', function () {
  const canvas = document.getElementById('qr-code');
  const saveButton = document.getElementById('save-button');

  console.log('Popup loaded');

  // Get the current active tab's URL
  chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
    const url = tabs[0].url;
    console.log('Active tab URL:', url);
    try {
      generateQRCode(url);
    } catch (error) {
      console.error('Error generating QR code:', error);
    }
  });

  // Save the QR code as an image
  saveButton.addEventListener('click', function () {
    const url = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = url;
    link.download = 'qrcode.png';
    link.click();
  });

  // Function to generate the QR code
  function generateQRCode(text) {
    try {
      console.log('Generating QR code for:', text);
      const qr = new QRious({
        element: canvas,
        value: text,
        size: 200
      });
      console.log('QR code generated');
    } catch (error) {
      console.error('Error initializing QRious:', error);
    }
  }

  console.log('popup.js execution completed');
});
