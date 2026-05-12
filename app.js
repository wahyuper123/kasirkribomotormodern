let products =
JSON.parse(localStorage.getItem('products')) || [];

let cart = [];

function tambahProduk(){

  const barcode =
  document.getElementById('barcode').value;

  const name =
  document.getElementById('name').value;

  const category =
  document.getElementById('category').value;

  const stock =
  Number(document.getElementById('stock').value);

  const modal =
  Number(document.getElementById('modal').value);

  const price =
  Number(document.getElementById('price').value);

  const image =
  document.getElementById('image').value;

  products.push({

    barcode,
    name,
    category,
    stock,
    modal,
    price,
    image

  });

  localStorage.setItem(
    'products',
    JSON.stringify(products)
  );

  alert('Produk berhasil ditambahkan');

  location.reload();
}

function loadProducts(){

  const produkGrid =
  document.getElementById('produkGrid');

  const tbody =
  document.getElementById('tbody');

  if(produkGrid){

    produkGrid.innerHTML = '';

    products.forEach((item,index)=>{

      produkGrid.innerHTML += `

      <div class="card"
      onclick="addToCart(${index})">

        <img src="${item.image}">

        <div class="card-content">

          <h3>${item.name}</h3>

          <p>
          Rp ${item.price.toLocaleString('id-ID')}
          </p>

          <div class="stock">
            Stok : ${item.stock}
          </div>

        </div>

      </div>

      `;
    });
  }

  if(tbody){

    tbody.innerHTML = '';

    products.forEach((item,index)=>{

      tbody.innerHTML += `

      <tr>

        <td>${item.barcode}</td>

        <td>
          <img src="${item.image}"
          width="70">
        </td>

        <td>${item.name}</td>

        <td>${item.category}</td>

        <td>${item.stock}</td>

        <td>
        Rp ${item.modal.toLocaleString('id-ID')}
        </td>

        <td>
        Rp ${item.price.toLocaleString('id-ID')}
        </td>

        <td>

          <button
          class="btn-danger"
          onclick="hapusProduk(${index})">

            Hapus

          </button>

        </td>

      </tr>

      `;
    });
  }
}

function hapusProduk(index){

  products.splice(index,1);

  localStorage.setItem(
    'products',
    JSON.stringify(products)
  );

  loadProducts();
}

function addToCart(index){

  const product = products[index];

  const exist =
  cart.find(
    item => item.barcode == product.barcode
  );

  if(exist){

    exist.qty += 1;

  }else{

    cart.push({
      ...product,
      qty:1
    });
  }

  renderCart();
}

function renderCart(){

  const cartItems =
  document.getElementById('cartItems');

  if(!cartItems) return;

  cartItems.innerHTML = '';

  let total = 0;

  cart.forEach(item=>{

    const subtotal =
    item.price * item.qty;

    total += subtotal;

    cartItems.innerHTML += `

    <div style="
    display:flex;
    justify-content:space-between;
    margin-bottom:15px;">

      <div>

        <strong>${item.name}</strong>

        <br>

        ${item.qty} x
        Rp ${item.price.toLocaleString('id-ID')}

      </div>

      <div>

        Rp ${subtotal.toLocaleString('id-ID')}

      </div>

    </div>

    `;
  });

  document.getElementById('total')
  .innerHTML =
  'Rp ' + total.toLocaleString('id-ID');
}

function checkout(){

  let total = 0;
  let modalTotal = 0;

  cart.forEach(item=>{

    total += item.price * item.qty;

    modalTotal += item.modal * item.qty;

  });

  const bayar =
  Number(document.getElementById('bayar').value);

  const kembali =
  bayar - total;

  document.getElementById('kembalian')
  .innerHTML =
  'Kembalian : Rp ' +
  kembali.toLocaleString('id-ID');

  const profit =
  total - modalTotal;

  const transactions =
  JSON.parse(localStorage.getItem('transactions')) || [];

  transactions.push({

    total,
    profit,
    tanggal:new Date()

  });

  localStorage.setItem(
    'transactions',
    JSON.stringify(transactions)
  );

  printStruk(total,bayar,kembali);

  cart = [];

  renderCart();

  loadLaporan();
}

function printStruk(total,bayar,kembali){

  let isi = '';

  cart.forEach(item=>{

    isi += `

    <p>
    ${item.name}
    (${item.qty}) =
    Rp ${(item.price * item.qty)
    .toLocaleString('id-ID')}
    </p>

    `;
  });

  const win =
  window.open('','','width=300,height=600');

  win.document.write(`

  <html>

  <head>

  <title>STRUK</title>

  <style>

  body{
    font-family:Courier New;
    padding:20px;
  }

  </style>

  </head>

  <body>

  <center>

  <h2>KRIBO MOTOR</h2>

  </center>

  <hr>

  ${isi}

  <hr>

  <h3>
  TOTAL :
  Rp ${total.toLocaleString('id-ID')}
  </h3>

  <p>
  Bayar :
  Rp ${bayar.toLocaleString('id-ID')}
  </p>

  <p>
  Kembali :
  Rp ${kembali.toLocaleString('id-ID')}
  </p>

  <br>

  <center>

  TERIMA KASIH

  </center>

  </body>

  </html>

  `);

  win.print();
}

function loadLaporan(){

  const transactions =
  JSON.parse(localStorage.getItem('transactions')) || [];

  const sales =
  document.getElementById('totalSales');

  if(!sales) return;

  const profit =
  document.getElementById('totalProfit');

  const trx =
  document.getElementById('totalTransaction');

  let totalSales = 0;
  let totalProfit = 0;

  transactions.forEach(item=>{

    totalSales += item.total;

    totalProfit += item.profit;

  });

  sales.innerHTML =
  'Rp ' + totalSales.toLocaleString('id-ID');

  profit.innerHTML =
  'Rp ' + totalProfit.toLocaleString('id-ID');

  trx.innerHTML =
  transactions.length;

  loadChart(transactions);
}

function loadChart(transactions){

  const ctx =
  document.getElementById('salesChart');

  if(!ctx) return;

  const labels = [];
  const totals = [];

  transactions.forEach(item=>{

    labels.push(
      new Date(item.tanggal)
      .toLocaleDateString('id-ID')
    );

    totals.push(item.total);

  });

  new Chart(ctx,{

    type:'line',

    data:{
      labels:labels,

      datasets:[{

        label:'Penjualan',

        data:totals,

        borderWidth:3,

        tension:0.4,

        fill:true

      }]
    }
  });
}

function hapusLaporan(){

  const yakin =
  confirm('Hapus semua laporan?');

  if(yakin){

    localStorage.removeItem(
      'transactions'
    );

    alert('Laporan dihapus');

    location.reload();
  }
}

loadProducts();
loadLaporan();