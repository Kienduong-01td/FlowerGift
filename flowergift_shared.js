/* FlowerGift - 12 sản phẩm gốc đúng tên, giá và hình ảnh */
(function () {
  'use strict';
  const PRODUCTS = [
  {
    "id": 1,
    "name": "Bó Hoa Hồng Đỏ Tình Yêu",
    "category": "Bó hoa",
    "image": "bohoahong.jpg",
    "img": "bohoahong.jpg",
    "price": 450000,
    "stock": 100,
    "desc": "Hoa tươi từ FlowerGift."
  },
  {
    "id": 2,
    "name": "Bó Hoa Hướng Dương Rực Rỡ",
    "category": "Bó hoa",
    "image": "bohuongduong.jpg",
    "img": "bohuongduong.jpg",
    "price": 350000,
    "stock": 100,
    "desc": "Hoa tươi từ FlowerGift."
  },
  {
    "id": 3,
    "name": "Bó Lan Hồ Điệp Sang Trọng",
    "category": "Bó hoa",
    "image": "bolanhodiep.jpg",
    "img": "bolanhodiep.jpg",
    "price": 650000,
    "stock": 100,
    "desc": "Hoa tươi từ FlowerGift."
  },
  {
    "id": 4,
    "name": "Hoa Cẩm Chướng",
    "category": "Hoa lẻ",
    "image": "camchuong1.jpg",
    "img": "camchuong1.jpg",
    "price": 15000,
    "stock": 100,
    "desc": "Hoa tươi từ FlowerGift."
  },
  {
    "id": 5,
    "name": "Hoa Cẩm Tú Cầu",
    "category": "Hoa lẻ",
    "image": "camtucau.jpg",
    "img": "camtucau.jpg",
    "price": 18000,
    "stock": 100,
    "desc": "Hoa tươi từ FlowerGift."
  },
  {
    "id": 6,
    "name": "Hoa Cúc Mẫu Đơn",
    "category": "Hoa lẻ",
    "image": "cucmaudon.jpg",
    "img": "cucmaudon.jpg",
    "price": 20000,
    "stock": 100,
    "desc": "Hoa tươi từ FlowerGift."
  },
  {
    "id": 7,
    "name": "Hoa Đồng Tiền",
    "category": "Hoa lẻ",
    "image": "hoadongtien.jpg",
    "img": "hoadongtien.jpg",
    "price": 12000,
    "stock": 100,
    "desc": "Hoa tươi từ FlowerGift."
  },
  {
    "id": 8,
    "name": "Hoa Hồng Đỏ",
    "category": "Hoa lẻ",
    "image": "hoahong.jpg",
    "img": "hoahong.jpg",
    "price": 15000,
    "stock": 100,
    "desc": "Hoa tươi từ FlowerGift."
  },
  {
    "id": 9,
    "name": "Hoa Ly Hồng",
    "category": "Hoa lẻ",
    "image": "hoaly.jpg",
    "img": "hoaly.jpg",
    "price": 22000,
    "stock": 100,
    "desc": "Hoa tươi từ FlowerGift."
  },
  {
    "id": 10,
    "name": "Hoa Hướng Dương",
    "category": "Hoa lẻ",
    "image": "huongduong1.jpg",
    "img": "huongduong1.jpg",
    "price": 16000,
    "stock": 100,
    "desc": "Hoa tươi từ FlowerGift."
  },
  {
    "id": 11,
    "name": "Hoa Tulip Hồng",
    "category": "Hoa lẻ",
    "image": "tulip1.jpg",
    "img": "tulip1.jpg",
    "price": 25000,
    "stock": 100,
    "desc": "Hoa tươi từ FlowerGift."
  },
  {
    "id": 12,
    "name": "Bó Hoa Tulip Hồng",
    "category": "Bó hoa",
    "image": "tulip2.jpg",
    "img": "tulip2.jpg",
    "price": 450000,
    "stock": 100,
    "desc": "Hoa tươi từ FlowerGift."
  }
];
  const KEY = 'flowergift_products_exact12_v1';
  const money = n => (Number(n)||0).toLocaleString('vi-VN') + 'đ';
  const read = (key, fallback) => { try { const x = JSON.parse(localStorage.getItem(key)); return x ?? fallback; } catch { return fallback; } };
  const html = x => String(x??'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const originals = Object.fromEntries(PRODUCTS.map(p => [String(p.id), p]));
  const normalize = p => {
    const original = originals[String(p.id)];
    if (original) return {...p, id:original.id, name:original.name, category:original.category, image:original.image, img:original.img, price:original.price, stock:Number(p.stock ?? 100)};
    return {...p, image:p.image || p.img || '', img:p.img || p.image || '', stock:Number(p.stock ?? p.stockCurrent ?? 0)};
  };
  const products = () => {
    const saved = read(KEY, null);
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return PRODUCTS.map(normalize);
    const extra = Object.values(saved).filter(p => !originals[String(p.id)]).map(normalize);
    const base = PRODUCTS.map(p => normalize(saved[String(p.id)] || p));
    return [...base, ...extra];
  };
  const get = id => products().find(p => String(p.id) === String(id));
  const save = obj => {
    const list = Array.isArray(obj) ? obj : Object.values(obj || {});
    const byId = Object.fromEntries(list.map(p => [String(p.id),p]));
    const fixed = Object.fromEntries(PRODUCTS.map(p => [String(p.id),normalize(byId[String(p.id)] || p)]));
    for (const p of list) if (!originals[String(p.id)]) fixed[String(p.id)] = normalize(p);
    localStorage.setItem(KEY, JSON.stringify(fixed));
    localStorage.setItem('admin_db_products', JSON.stringify(fixed));
    localStorage.setItem('admin_products', JSON.stringify(Object.values(fixed).map(p => ({...p,stockCurrent:p.stock}))));
  };
  const normalizeCart = p => {
    const original = get(p.id ?? p.productId ?? p.maSP);
    const price = original ? original.price : (typeof p.price === 'string' ? Number(p.price.replace(/[^0-9]/g,'')) : Number(p.price)) || 0;
    return {...p,id:original ? original.id : p.id,name:original ? original.name : p.name,img:original ? original.img : (p.img||p.image||''),image:original ? original.image : (p.image||p.img||''),price,priceStr:money(price),qty:Math.max(1,Number(p.qty ?? p.quantity ?? 1)||1)};
  };
  const getCart = () => {
    let cart = read('cart', null);
    if (!Array.isArray(cart) || !cart.length) cart = read('flowergift_cart', []);
    return (Array.isArray(cart) ? cart : []).map(normalizeCart);
  };
  const saveCart = cart => {
    const normalized = (Array.isArray(cart) ? cart : []).map(normalizeCart);
    localStorage.setItem('cart',JSON.stringify(normalized));
    localStorage.setItem('flowergift_cart',JSON.stringify(normalized));
    window.dispatchEvent(new CustomEvent('flowergift:cart-updated',{detail:normalized}));
    return normalized;
  };
  const addToCart = (id,qty=1) => {
    const p=get(id), n=Number(qty);
    if (!p || !Number.isInteger(n) || n<1) { alert('Sản phẩm hoặc số lượng không hợp lệ.'); return false; }
    const cart=getCart(), found=cart.find(x => String(x.id)===String(p.id));
    if ((Number(found?.qty)||0)+n > Number(p.stock)) { alert('Số lượng vượt quá tồn kho.'); return false; }
    if (found) found.qty=Number(found.qty)+n;
    else cart.push({...p,qty:n,priceStr:money(p.price)});
    saveCart(cart); alert('Đã thêm sản phẩm vào giỏ hàng!'); return true;
  };
  const card = p => `<article class="product-card"><a class="product-photo" href="chitiethoa_3.html?id=${encodeURIComponent(p.id)}"><img src="${html(p.img)}" alt="${html(p.name)}" loading="lazy"></a><div class="product-info"><span class="product-category">${html(p.category)}</span><h3><a href="chitiethoa_3.html?id=${encodeURIComponent(p.id)}">${html(p.name)}</a></h3><strong class="price">${money(p.price)}</strong><div class="product-actions"><a class="btn btn-outline" href="chitiethoa_3.html?id=${encodeURIComponent(p.id)}">Chi tiết</a><button type="button" class="btn" data-flowergift-add="${html(p.id)}">Thêm vào giỏ</button></div></div></article>`;
  document.addEventListener('click', e => { const b=e.target.closest('[data-flowergift-add]'); if(b) addToCart(b.dataset.flowergiftAdd); });
  window.FlowerGift={products,get,money,save,getCart,saveCart,addToCart,card};
})();
