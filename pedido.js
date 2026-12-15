const menu = [
 [5,'Salmão ao molho','Com creme de espinafre e limão.',54,'Peixes'],
 [3,'Camarão da casa','Com alho, ervas frescas e limão.',46,'Frutos do mar'],
 [1,'Sashimi misto','Seleção de peixes com pepino e brotos.',42,'Japonesa'],
 [0,'Salmão grelhado','Com legumes salteados e limão.',52,'Peixes'],
 [7,'Peixe do dia','Filé na chapa com aspargos e batatas.',48,'Peixes'],
 [9,'Massa com camarão','Espaguete com tomate, alho e salsa.',49,'Frutos do mar'],
 [6,'Uramaki de salmão','Oito peças com salmão e cream cheese.',34,'Japonesa'],
 [8,'Limonada com hortelã','Suco natural com gelo, 400 ml.',12,'Bebidas'],
 [10,'Coquetel tropical','Mix de frutas sem álcool, 300 ml.',18,'Bebidas']
]
const get = id => document.getElementById(id)
const basket = document.querySelector('dialog')
const money = value => value.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}).replace(/\s/g,' ')
const cart = new Map()
let category = 'Todos'

function renderMenu(){
 const full = location.hash === '#menu'
 document.body.classList.toggle('full',full)
 get('title').innerHTML = full ? 'Nosso <em>cardápio</em>' : 'Favoritos <em>da casa</em>'
 const categories = ['Todos', ...new Set(menu.map(item=>item[4]))]
 get('filters').innerHTML = full ? categories.map(name =>
   `<button aria-pressed="${category===name}">${name}</button>`).join('') : ''
 document.querySelector('.grid').innerHTML = menu.map(([id,name,desc,price,type],index)=>{
   if(full ? category!=='Todos' && category!==type : index>=3) return ''
   return `<article><img src="${id}.jpg" alt="${name}"><h3>${name}</h3><p>${desc}</p>
   <div class="buy"><b>${money(price)}</b><button onclick="change(${index},1)" aria-label="Adicionar ${name}">Adicionar <span class="add">+</span></button></div></article>`
 }).join('')
}
get('filters').onclick = event=>{
 if(event.target.tagName!=='BUTTON') return
 category = event.target.textContent
 renderMenu()
}
function route(){
 category='Todos'
 renderMenu()
 if(location.hash==='#contato') get('contato').scrollIntoView()
 else window.scrollTo(0,0)
}
window.addEventListener('hashchange',route)
route()

function change(index,delta){
 const qty = (cart.get(index)||0)+delta
 if(qty>0) cart.set(index,qty)
 else cart.delete(index)
 try{localStorage.setItem('mare-cart',JSON.stringify([...cart]))}catch{}
 renderCart()
}
function renderCart(){
 let count=0,total=0
 const lines=['Olá, Maré Fresca! Gostaria de pedir:','']
 get('items').innerHTML = [...cart].map(([index,qty])=>{
   const [,name,,price]=menu[index]
   count+=qty
   total+=qty*price
   lines.push(`${qty}x ${name} — ${money(price*qty)}`)
   return `<div class="row"><div><b>${name}</b><span>${money(price*qty)}</span></div>
   <div class="step"><button aria-label="Diminuir ${name}" onclick="change(${index},-1)">−</button>${qty}<button aria-label="Aumentar ${name}" onclick="change(${index},1)">+</button></div></div>`
 }).join('') || '<p>Seu carrinho está vazio. Escolha um prato para começar.</p>'
 get('count').textContent=count
 get('summary').hidden=!count
 get('total').textContent=money(total)
 lines.push('','Total: '+money(total))
 const note=get('notes').value.trim()
 if(note) lines.push('Observações: '+note)
 get('send').href='https://wa.me/5500000000000?text='+encodeURIComponent(lines.join('\n'))
}
function openCart(){basket.showModal()}
get('notes').oninput=renderCart
try{
 for(const [id,qty] of JSON.parse(localStorage.getItem('mare-cart')||'[]')){
   if(Number.isInteger(id)&&menu[id]&&Number.isSafeInteger(qty)&&qty>0) cart.set(id,qty)
 }
}catch{}
renderCart()
