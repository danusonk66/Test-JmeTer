// ฟังก์ชันสำหรับสลับการแสดงรายละเอียดของการ์ด
function showDetails(id) {
    const content = document.getElementById(id);

    // ตรวจสอบว่ามีคลาส 'active' อยู่หรือไม่
    if (content.classList.contains('active')) {
        // ถ้ามีอยู่แล้ว ให้ซ่อน
        content.classList.remove('active');
        // เปลี่ยนข้อความปุ่ม
        event.target.textContent = 'ดูรายละเอียด';
    } else {
        // ถ้ายังไม่มี ให้แสดง
        content.classList.add('active');
        // เปลี่ยนข้อความปุ่ม
        event.target.textContent = 'ซ่อนรายละเอียด';
    }
}

// *** เพิ่มฟังก์ชันอื่น ๆ ที่นี่ เช่น การกรองตามแนว (Optional) ***
/*
// ตัวอย่าง: การกรองตามปุ่มประเภท
document.addEventListener('DOMContentLoaded', () => {
    // โค้ดสำหรับเพิ่มปุ่มกรอง และเขียน logic การซ่อน/แสดงการ์ดตาม attribute data-genre
});
*/