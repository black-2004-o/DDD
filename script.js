function login() {
  const u = document.getElementById('username').value;
  const p = document.getElementById('password').value;

  if (u === 'admin' && p === '123') {
    localStorage.setItem('loggedIn', true);
    window.location.href = 'home.html';
  } else {
    document.getElementById('error').innerText = 'Sai tài khoản hoặc mật khẩu';
  }
}

function checkLogin() {
  if (!localStorage.getItem('loggedIn')) {
    alert("Bạn cần đăng nhập trước");
    window.location.href = 'index.html';
  }
}

function viewProduct(id) {
  localStorage.setItem('productID', id);
  window.location.href = 'product.html';
}

function loadProduct() {
  const id = localStorage.getItem('productID');
  const container = document.getElementById('product-detail');
  let content = '';
  if (id === 'tra') {
    content = '<h2>Trà Thảo Dược</h2><p>Thanh nhiệt, giải độc gan, hỗ trợ tiêu hóa, giảm huyết áp.</p>';
  } else if (id === 'prosure') {
    content = '<h2>Sữa Prosure Energy</h2><p>Phục hồi, tăng cân lành mạnh, giàu dinh dưỡng.</p>';
  } else if (id === 'beauty') {
    content = '<h2>Beauty More Collagen</h2><p>Làm đẹp da, bổ sung Collagen, chống lão hóa.</p>';
  }
  container.innerHTML = content;
}