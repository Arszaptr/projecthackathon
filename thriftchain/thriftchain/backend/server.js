const products = [
  { 
    id: 1, 
    name: 'Kaos Polos Second', 
    price: 25000, 
    stock: 5, 
    sold: 0, 
    sellerId: 1, 
    image: 'kaos.jpg' 
  },
  { 
    id: 2, 
    name: 'Celana Jeans', 
    price: 75000, 
    stock: 3, 
    sold: 0, 
    sellerId: 1, 
    image: 'jeans.jpg' 
  }
];

// FIX ADD PRODUCT - Pastikan price NUMBER
app.post('/api/products', (req, res) => {
  const { name, price, stock, sellerId } = req.body;
  
  // VALIDASI & FIX PRICE
  const safePrice = parseFloat(price) || 0;
  const safeStock = parseInt(stock) || 10;
  
  const product = { 
    id: Date.now(), 
    name: name || 'Produk Tanpa Nama',
    price: safePrice,  // ✅ NUMBER!
    stock: safeStock,
    sold: 0,
    sellerId: parseInt(sellerId) || 1,
    image: 'default.jpg'
  };
  
  products.push(product);
  console.log('🆕 New product:', product);
  res.json({ message: '✅ Produk berhasil ditambah!', product });
});

// FIX PURCHASE
app.post('/api/purchase', (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = products.find(p => p.id == productId);
  
  if (!product) {
    return res.status(404).json({ message: '❌ Produk tidak ditemukan!' });
  }
  
  if (product.stock >= quantity) {
    product.stock -= quantity;
    product.sold += quantity;
    console.log('💰 Sold:', product.name, 'Total sold:', product.sold);
    res.json({ 
      message: `✅ Berhasil beli ${quantity}x ${product.name}!`, 
      product,
      total: (product.price * quantity).toFixed(0)
    });
  } else {
    res.status(400).json({ message: '❌ Stock tidak cukup!' });
  }
});