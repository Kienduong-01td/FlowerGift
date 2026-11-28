"use strict";
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function render() {
  const q = document.getElementById('tukhoa').value.trim().toLocaleLowerCase('vi');
  const c = document.getElementById('category').value;
  const rows = FlowerGift.products().filter(p => {
    const cat = p.category === 'Hoa bó' ? 'Bó hoa' : p.category;
    return (!c || cat === c) && (!q || (p.name + ' ' + cat).toLocaleLowerCase('vi').includes(q));
  });
  document.getElementById('result-count').textContent = rows.length + ' sản phẩm phù hợp';
  document.getElementById('product-list').innerHTML = rows.map(p => {
    const id = encodeURIComponent(String(p.id));
    const cat = p.category === 'Hoa bó' ? 'Bó hoa' : p.category;
    return `<article class="product-card"><a class="product-photo" href="chitiethoa_3.html?id=${id}"><img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy"></a><div class="product-info"><span class="product-category">${esc(cat)}</span><h3><a href="chitiethoa_3.html?id=${id}">${esc(p.name)}</a></h3><strong class="price">${FlowerGift.money(p.price)}</strong><div class="product-actions"><a class="btn btn-outline" href="chitiethoa_3.html?id=${id}">Chi tiết</a><button type="button" class="btn add-cart" data-id="${esc(p.id)}" ${Number(p.stock ?? p.stockCurrent ?? 0) <= 0 ? 'disabled' : ''}>Thêm vào giỏ</button></div></div></article>`;
  }).join('') || '<div class="empty-state">Không tìm thấy sản phẩm phù hợp.</div>';
}
const selectedCategory = new URLSearchParams(location.search).get('category');
if (selectedCategory) { const normalized = selectedCategory.toLowerCase() === 'bo hoa' ? 'Bó hoa' : selectedCategory; document.getElementById('category').value = normalized; }
document.getElementById('tukhoa').addEventListener('input', render);
document.getElementById('category').addEventListener('change', render);
document.getElementById('product-list').addEventListener('click', e => {
  const btn = e.target.closest('button.add-cart');
  if (btn) FlowerGift.addToCart(btn.dataset.id);
});
render();
