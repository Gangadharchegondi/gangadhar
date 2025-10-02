// This file contains the QR code scanning functionality for the Attendance System.

const video = document.getElementById('qr-video');
const qrScanner = new QrScanner(video, result => {
    console.log('QR code scanned:', result);
    // Here you can handle the scanned result, e.g., log attendance
});

// Start the QR scanner
QrScanner.start();

// Stop the QR scanner when the window is closed
window.addEventListener('beforeunload', () => {
    qrScanner.stop();
});