// Tạo một hàm xử lý, hàm này sẽ chạy KHI BẠN BẤM NÚT
function xulyHienThi() {
    // 1. Lấy ra cái ô nhập tên
    const oNhap = document.getElementById("o-nhap-ten");

    // 2. Lấy giá trị (chữ) mà bạn vừa gõ trong ô đó (.value)
    const tenDaNhap = oNhap.value;

    // 3. In cái tên đó ra thẻ p
    document.getElementById("ket-qua-ten").innerText = "Tên của bạn là: " + tenDaNhap;
}