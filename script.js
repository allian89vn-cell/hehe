// Hàm chạy khi di chuột vào hoặc dùng phím TAB focus vào ảnh nhỏ
function upDate(previewPic) {
  // Kiểm tra trong Console xem hàm có chạy không
  console.log("Sự kiện kích hoạt: " + previewPic.alt);

  let displayDiv = document.getElementById("image");

  // Đổi chữ và ảnh nền của khung lớn theo ảnh nhỏ được chọn
  displayDiv.innerHTML = previewPic.alt;
  displayDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

// Hàm chạy khi bỏ chuột ra ngoài hoặc khi ảnh mất focus (blur)
function unDo() {
  console.log("Đã rời khỏi hình ảnh.");

  let displayDiv = document.getElementById("image");

  // Trả lại ảnh nền rỗng và dòng chữ mặc định ban đầu
  displayDiv.style.backgroundImage = "url('')";
  displayDiv.innerHTML =
    "Di chuột hoặc sử dụng phím Tab để hiển thị hình ảnh ở đây";
}

// BƯỚC 8 & 9: Thêm hàm tự động chạy khi trang web tải xong (window.onload)
window.onload = function () {
  console.log(
    "Trang web đã tải xong. Bắt đầu tự động thêm thuộc tính tabindex.",
  );

  // Lấy danh sách tất cả các ảnh có class là 'preview'
  let images = document.getElementsByClassName("preview");

  // Vòng lặp duyệt qua từng hình ảnh để thêm thuộc tính tabindex = "0"
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }

  console.log(
    "Đã thêm thành công thuộc tính tabindex cho " +
      images.length +
      " hình ảnh.",
  );
};
