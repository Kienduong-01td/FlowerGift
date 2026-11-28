"use strict";
const id = new URLSearchParams(location.search).get('id');
const p = id ? FlowerGift.get(id) : null;
const el = document.getElementById('detail');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
if (!p) {
  el.innerHTML = '<div class="empty-state">Không tìm thấy sản phẩm. <a href="danhsachtimkiem_3.html">Quay lại danh sách</a></div>';
} else {
  const stock = Math.max(0, Number(p.stock ?? p.stockCurrent ?? 0));
  const cat = p.category === 'Hoa bó' ? 'Bó hoa' : p.category;
  el.innerHTML = `<div class="detail-layout"><div class="detail-image"><img src="${esc(p.img)}" alt="${esc(p.name)}"></div><div class="detail-copy"><span class="eyebrow">${esc(cat)}</span><h1>${esc(p.name)}</h1><div class="price">${FlowerGift.money(p.price)}</div><p>${esc(p.desc || 'Sản phẩm hoa tươi từ FlowerGift.')}</p><p><b>Tình trạng:</b> ${stock > 0 ? 'Còn hàng ('+stock+' sản phẩm)' : 'Tạm hết hàng'}</p><label for="qty"><b>Số lượng mua</b></label><div class="quantity-tools"><button id="minus" type="button">−</button><input id="qty" type="number" min="1" max="${stock}" value="1" ${stock === 0 ? 'disabled' : ''}><button id="plus" type="button">+</button></div><button class="btn" id="add" ${stock === 0 ? 'disabled' : ''}>THÊM VÀO GIỎ HÀNG</button><p><a href="danhsachtimkiem_3.html">Tiếp tục xem hoa</a></p></div></div>`;
  const qty = document.getElementById('qty');
  const clamp = n => Math.max(1, Math.min(stock, Number.isFinite(n) ? n : 1));
  document.getElementById('minus').onclick = () => qty.value = clamp((Number(qty.value)||1)-1);
  document.getElementById('plus').onclick = () => qty.value = clamp((Number(qty.value)||1)+1);
  document.getElementById('add').onclick = () => {
    const n = Number(qty.value);
    const current = FlowerGift.getCart().find(x => String(x.id) === String(p.id));
    if (!Number.isInteger(n) || n < 1 || n > stock || (Number(current?.qty)||0)+n > stock) { alert('Số lượng vượt quá tồn kho.'); return; }
    FlowerGift.addToCart(p.id, n);
  };
}
