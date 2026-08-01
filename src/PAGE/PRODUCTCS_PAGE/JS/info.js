import axios from '../../../../node_modules/axios/dist/esm/axios.js';
let API = 'http://localhost:3000/basket'

let userDate = JSON.parse(localStorage.getItem('info'))
let title = document.querySelector('.breadcrumb-title')
let name = document.querySelector('.product-name')
let brand = document.querySelector('.product-brand')
let price = document.querySelector('.product-price')
let txt = document.querySelector('.product-text')
let img = document.querySelector('.img')
let addbtn = document.querySelector('.add-cart-btn')

function infoUser(info){
    title.innerHTML = `Home / ${info.name}`
    name.textContent = info.name
    brand.innerHTML = `by ${info.company}`
    price.innerHTML = `$${info.price.toFixed(2).replace('.', ',')}`
    txt.textContent = info.text
    img.src = info.img

    addbtn.onclick = async () => {
        try {
            let {data} = await axios.get(API)
            let e = data.find(item => item.name == info.name)
            if(e){
                let cnt = e.count || 1
                await axios.patch(`${API}/${e.id}`, {count: cnt + 1})
            } else {
                await axios.post(API, { ...info, count: 1 })
            }
        } catch (error) {
            console.log(error)
        }
    }
}
infoUser(userDate)



let home = document.querySelector('.home')
home.onclick = () => {
    location.href = '../HOME/index.html'
}



let about = document.querySelector('.product')
about.onclick = () => {
    location.href = '../PRODUCTCS/product.html'
}