import axios from '../../../../node_modules/axios/dist/esm/axios.js';
let basket = document.querySelector('.cart-icon')
let menuModal = document.querySelector('.bag-modal')
let Close = document.querySelector('.bag-close-btn')

basket.onclick = () => {
    menuModal.showModal()
}

Close.onclick = () => {
    menuModal.close()
}





let API = 'http://localhost:3000/basket'
let contInfo = document.querySelector('.bag-list')
let total = document.querySelector('.bag-total-value')
let user = document.querySelector('.cart-count')

async function info() {
    try {
        let {data} = await axios.get(API)
        user.textContent = data.length
        add(data)
    } catch (error) {
        console.log(error)
    }
}

function add(user){
    contInfo.innerHTML = ``
    let sum = 0

    user.forEach(elem => {
        let current = elem.count || 1
        let box = document.createElement('div')
        box.className = 'bag-item'
        box.innerHTML = `<div class="bag-item-img-place">
        <img src="${elem.img}" alt="">
      </div>

      <div class="bag-item-info">
        <div class="bag-item-top">
          <h3 class="bag-item-name">${elem.name}</h3>
          <button class="bag-item-remove-btn" type="button" aria-label="Remove item">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
        </div>

        <p class="bag-item-price">$${elem.price}</p>

        <div class="bag-item-count-box">
          <button class="bag-count-plus-btn" type="button" aria-label="Increase quantity">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5V19M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
          <span class="bag-item-count">${current}</span>
          <button class="bag-count-minus-btn" type="button" aria-label="Decrease quantity">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12H19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
      </div>`

      sum += elem.price * current
      total.innerHTML = `$${sum.toFixed(2).replace('.', ',')}`


    //   delete
    let delbtn = box.querySelector('.bag-item-remove-btn')
    delbtn.onclick = () => {
        deleteUser(elem.id)
    }


    // cnt
    let cnt = box.querySelector('.bag-item-count')
    let plus = box.querySelector('.bag-count-plus-btn')
    plus.onclick = async (e) => {
        e.preventDefault()
        let p = Number(cnt.textContent) + 1
        cnt.textContent = p
        sum += elem.price
        total.innerHTML = `$${sum.toFixed(2).replace('.', ',')}`

        try {
            await axios.patch(`${API}/${elem.id}`, { count: p })
        } catch (error) {
            console.log(error)
        }
    }

    let minus = box.querySelector('.bag-count-minus-btn')
    minus.onclick = async (e) => {
        e.preventDefault()
        let p = Number(cnt.textContent) - 1
        cnt.textContent = p
        sum -= elem.price
        total.innerHTML = `$${sum.toFixed(2).replace('.', ',')}`
        try {
            if(p == 0){
                deleteUser(elem.id)
            }
            await axios.patch(`${API}/${elem.id}`, { count: p })
            menuModal.showModal()
        } catch (error) {
            console.log(error)
        }
    }

    // clear
    let clear = document.querySelector('.checkout-btn')
    clear.onclick = async (e) => {
        e.preventDefault()
        try {
            let {data} = await axios.get(API)
            data.map(elem => axios.delete(`${API}/${elem.id}`))
        } catch (error) {
            console.log(error)
        }
    }

      contInfo.append(box)
    });
}
info()





// delete
async function deleteUser(id) {
    try {
        await axios.delete(`${API}/${id}`)
        info()
    } catch (error) {
        console.log(error)
    }
}