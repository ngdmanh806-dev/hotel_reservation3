// ===== DỮ LIỆU PHÒNG =====
let rooms = JSON.parse(localStorage.getItem("rooms")) || [
  { name: "Phòng đơn", price: 500000, status: "Trống" },
  { name: "Phòng đôi", price: 800000, status: "Đã đặt" },
  { name: "Phòng VIP", price: 1200000, status: "Trống" }
];

// ===== HIỂN THỊ CHO KHÁCH HÀNG =====
function showCustomerRooms() {
  const container = document.getElementById("customer-room-list");
  if (!container) return;
  container.innerHTML = "";
  rooms.forEach((room, i) => {
    container.innerHTML += `
      <div class="room-card">
        <h3>${room.name}</h3>
        <p>Giá: ${room.price.toLocaleString()} VND</p>
        <p>Trạng thái: ${room.status}</p>
        ${room.status === "Trống"
          ? `<button onclick="bookRoom(${i})">Đặt phòng</button>`
          : `<button disabled>Đã đặt</button>`
        }
      </div>
    `;
  });
}

// ===== ĐẶT PHÒNG (CHO KHÁCH HÀNG) =====
function bookRoom(i) {
  if (rooms[i].status === "Trống") {
    rooms[i].status = "Đã đặt";
    alert("Bạn đã đặt thành công " + rooms[i].name);
    saveRooms();
    showCustomerRooms();
  }
}

// ===== ADMIN LOGIN =====
function checkPassword() {
  const pw = document.getElementById("adminPassword").value;
  const err = document.getElementById("error-message");
  if (pw === "12345") {
    document.getElementById("login-section").style.display = "none";
    document.getElementById("admin-section").style.display = "block";
    displayAdminRooms();
  } else {
    err.textContent = "Sai mật khẩu!";
  }
}

function logout() {
  document.getElementById("admin-section").style.display = "none";
  document.getElementById("login-section").style.display = "block";
}

// ===== ADMIN CHỨC NĂNG =====
function displayAdminRooms() {
  const list = document.getElementById("roomList");
  if (!list) return;
  list.innerHTML = "";
  rooms.forEach((r, i) => {
    list.innerHTML += `
      <tr>
        <td><input value="${r.name}" onchange="editRoom(${i}, 'name', this.value)"></td>
        <td><input type="number" value="${r.price}" onchange="editRoom(${i}, 'price', this.value)"></td>
        <td>
          <select onchange="editRoom(${i}, 'status', this.value)">
            <option ${r.status==="Trống"?"selected":""}>Trống</option>
            <option ${r.status==="Đã đặt"?"selected":""}>Đã đặt</option>
          </select>
        </td>
        <td><button onclick="deleteRoom(${i})">Xóa</button></td>
      </tr>
    `;
  });
}

function addRoom() {
  const name = document.getElementById("roomName").value;
  const price = document.getElementById("roomPrice").value;
  const status = document.getElementById("roomStatus").value;
  if (!name || !price) return alert("Vui lòng nhập đủ thông tin!");

  rooms.push({ name, price: Number(price), status });
  saveRooms();
  displayAdminRooms();

  document.getElementById("roomName").value = "";
  document.getElementById("roomPrice").value = "";
}

function editRoom(i, field, value) {
  rooms[i][field] = field === "price" ? Number(value) : value;
  saveRooms();
}

function deleteRoom(i) {
  if (confirm("Bạn chắc muốn xóa phòng này?")) {
    rooms.splice(i, 1);
    saveRooms();
    displayAdminRooms();
  }
}

// ===== LƯU DỮ LIỆU =====
function saveRooms() {
  localStorage.setItem("rooms", JSON.stringify(rooms));
}

// ===== KHỞI TẠO =====
window.onload = function() {
  showCustomerRooms();
};