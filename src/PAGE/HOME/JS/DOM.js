import {  } from './API.js'
let cont = document.querySelector('.card-list')

export function getUser(user){
    cont.innerHTML = ``

    user.slice(1, 4).forEach(elem => {
        let box = document.createElement('div')
        box.className = 'card'
        box.innerHTML = `<div class="card-img-place">
          <!-- сюда картина товара, например: <img src="images/product-1.jpg" class="card-img" alt=""> -->
           <img src="${elem.img}" alt="">
        </div>
        <h3 class="card-name">${elem.name}</h3>
        <p class="card-price">${elem.price}</p>`

        box.onclick = () => {
            localStorage.setItem()
        }

        cont.append(box)
    });
}