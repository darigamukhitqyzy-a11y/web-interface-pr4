function showSection(id) {
  const sections = document.querySelectorAll('.section');
  sections.forEach(sec => sec.style.display = 'none');
  document.getElementById(id).style.display = 'block';
}

document.addEventListener('DOMContentLoaded', () => {
  showSection('orders'); // по умолчанию первый раздел
});

// Тапсырыс формасы
document.getElementById('orderForm').addEventListener('submit', function(e){
  e.preventDefault();
  const client = document.getElementById('clientName').value;
  const book = document.getElementById('bookSelect').value;
  const amount = document.getElementById('amount').value;
  const table = document.querySelector('#orders table');
  const row = table.insertRow();
  row.insertCell(0).innerText = table.rows.length - 1;
  row.insertCell(1).innerText = client;
  row.insertCell(2).innerText = book;
  row.insertCell(3).innerText = amount + " ₸";
  document.getElementById('orderMsg').innerText = "Тапсырыс қосылды!";
  this.reset();
});

// Төлем формасы
document.getElementById('paymentForm').addEventListener('submit', function(e){
  e.preventDefault();
  const type = document.getElementById('paymentType').value;
  document.getElementById('paymentMsg').innerText = type + " арқылы төлем жасалды!";
});

