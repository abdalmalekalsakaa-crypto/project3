const products = [
{id:1,name:"iPhone 15",price:1200,cat:"phones",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRy06Lc13NWk9ezb6ql8Ba0d5MgqhzHtNz42Q&s",desc:"Latest Apple phone"},
{id:2,name:"Galaxy S24",price:1100,cat:"phones",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqLevhlGJ9Z_ti3RgpjEWmK7H0H7DY8FZWcA&s",desc:"Samsung flagship"},
{id:3,name:"MacBook Pro",price:2200,cat:"laptops",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOG9NInTNx_iX5phIDNY6jC2Sp-uCMUWbHsA&s",desc:"Powerful laptop"},
{id:4,name:"Dell XPS",price:1800,cat:"laptops",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_h01jBz3O1qHHr8Txho8G7B4NsfYUvuSEuA&s",desc:"Premium Windows laptop"},
{id:5,name:"AirPods Pro",price:250,cat:"headphones",img:"https://m.media-amazon.com/images/I/61sRKTAfrhL.jpg",desc:"Noise canceling"},
{id:6,name:"Sony XM5",price:350,cat:"headphones",img:"https://m.media-amazon.com/images/I/61ULAZmt9NL.jpg",desc:"Best ANC"}
]

const grid = document.getElementById("productGrid");
const favCounts = document.getElementById("favCount");
let favorites = [];

/* Render once */
products.forEach(p=>{
grid.innerHTML += `
<div class="col-md-4 mb-4 product-item" data-cat="${p.cat}">
<div class="p-3 product-card w-100 h-100 text-center">
<img src="${p.img}" class="img-fluid mb-2">
<h5>${p.name}</h5>
<p>$${p.price}</p>
<button class="btn btn-sm btn-outline-primary preview-btn" data-id="${p.id}">Preview</button>
<button class="btn btn-sm btn-primary fav-btn" data-id="${p.id}">❤</button>
</div>
</div>`;
});

document.querySelectorAll(".filter-btn").forEach(btn=>{
btn.onclick = ()=>{
document.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));
btn.classList.add("active");

const cat = btn.dataset.category;
document.querySelectorAll(".product-item").forEach(card=>{
card.style.display = (cat ==="all" || card.dataset.cat===cat) ? "block" : "none";
});
};
});

document.addEventListener("click", e=>{
if(e.target.classList.contains("fav-btn")){
const id = e.target.dataset.id;
if(!favorites.includes(id)){
favorites.push(id);
favCount.textContent = favorites.length;
}
}
});


/* MODAL */
const modal=new bootstrap.Modal('#productModal');
document.addEventListener("click",e=>{
if(e.target.classList.contains("preview-btn")){
let p=products.find(x=>x.id==e.target.dataset.id);
modal.show();
modalImg.src=p.img;
modalName.textContent=p.name;
modalDesc.textContent=p.desc;
modalPrice.textContent="$"+p.price;
modalFavBtn.onclick=()=>{ if(!favorites.includes(p.id)){favorites.push(p.id);favCount.textContent=favorites.length;} }
}
});

/* DARK MODE */
const toggle = document.getElementById("darkToggle");
toggle.onclick = ()=> document.body.classList.toggle("dark-mode");


/* FOOTER YEAR */
document.getElementById("year").textContent=new Date().getFullYear();