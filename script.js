const envelope = document.getElementById('envelope');
const letterPopup = document.getElementById('letterPopup');
const closeBtn = document.getElementById('closeBtn');

// เมื่อคลิกที่ซองจดหมาย
envelope.addEventListener('click', () => {
    envelope.classList.add('open'); // เปิดฝาซอง
    setTimeout(() => {
        letterPopup.classList.add('show'); // แสดงป๊อปอัพจดหมายหลังจากเปิดฝา
    }, 500); // รอ 0.5 วินาที
});

// เมื่อคลิกที่ปุ่มปิด
closeBtn.addEventListener('click', () => {
    letterPopup.classList.remove('show'); // ซ่อนป๊อปอัพจดหมาย
    envelope.classList.remove('open'); // ปิดฝาซอง
});