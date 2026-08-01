import axios from '../../../../node_modules/axios/dist/esm/axios.js';

let API = 'http://localhost:3000/users'
let tbody =  document.querySelector('.admin-table-body')
import { file64, toBase64 } from '../../../file64.js'

async function admin() {
    try {
        let {data} = await axios.get(API)
        adminUser(data)
    } catch (error) {
        console.log(error)
    }
}




// edit element
let edModal = document.querySelector('.edit-modal')
let edForm = document.querySelector('.edit-form')
let edClose = document.querySelector('.edit-modal-close-btn')



function adminUser(user){
    tbody.innerHTML = ``

    user.forEach(elem => {
        let box = document.createElement('tr')
        box.className = 'admin-row'
        box.innerHTML = `<td class="admin-td">
            <div class="admin-td-img-place">
                <img src="${elem.img}" alt="">
              <!-- сюда картина товара, например: <img src="images/product-1.jpg" class="admin-td-img" alt=""> -->
            </div>
          </td>
          <td class="admin-td">${elem.name}</td>
          <td class="admin-td">${elem.company}</td>
          <td class="admin-td">$${elem.price.toFixed(2).replace('.', ',')}</td>
          <td class="admin-td admin-td-actions">
            <button class="info-btn" type="button" aria-label="Product info">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.7"/>
                <path d="M12 11v5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
                <circle cx="12" cy="7.8" r="1" fill="currentColor"/>
              </svg>
            </button>
            <button class="edit-btn" type="button" aria-label="Edit product">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <button class="delete-btn" type="button" aria-label="Delete product">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6h16Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </td>`

        //   delete
        let delbtn = box.querySelector('.delete-btn')
        delbtn.onclick = () => {
            deleteUser(elem.id)
        }


        // edit
        let edbtn = box.querySelector('.edit-btn')
        edbtn.onclick = () => {
            edModal.showModal()
            edForm.querySelector('.edit-img-preview').src = elem.img
            edForm.dataset.img = elem.img
            edForm['name'].value = elem.name
            edForm['select'].value = elem.company
            edForm['price'].value = elem.price
            edForm['text'].value = elem.text
            edForm.dataset.id = elem.id
        }


        // info
        let infobtn = box.querySelector('.info-btn')
        infobtn.onclick = () => {
            infoUser(elem.id)
        }
          
          tbody.append(box)
    });
}
admin()





async function deleteUser(id) {
    try {
        await axios.delete(`${API}/${id}`)
        admin()
    } catch (error) {
        console.log(error)
    }
}







// teleport
let site = document.querySelector('.site-link-btn')
site.onclick = () => {
    location.href = '../HOME/index.html'
}





// add
let addModal = document.querySelector('.add-modal')
let plus = document.querySelector('.add-product-btn')
let addForm = document.querySelector('.add-form')
let addClose = document.querySelector('.add-modal-close-btn')
plus.onclick = () => {
    addModal.showModal()
}

addClose.onclick = () => {
    addModal.close()
    addForm.reset()
}

addForm.onsubmit = async (el) => {
    el.preventDefault()
    let file = addForm['img'].files[0]
    let avatar = file ? await toBase64(file) : addForm.dataset.img

    let newUser = {
        id: Date.now(),
        status: false,
        name: addForm['name'].value,
        company: addForm['select'].value,
        price: Number(addForm['price'].value),
        text: addForm['text'].value,
        img: avatar
    }

    addUser(newUser)
    addModal.close()
    addForm.reset()
}

file64(addForm['img'], addForm.querySelector('.add-img-preview'))

async function addUser(newUser) {
    try {
        await axios.post(API, newUser)
        admin()
    } catch (error) {
        console.log(error)
    }
}









// edit
edClose.onclick = () => {
    edModal.close()
}

edForm.onsubmit = async (el) => {
    el.preventDefault()
    let id = edForm.dataset.id

    let file = edForm['img'].files[0]
    let avatar = file ? await toBase64(file) : edForm.dataset.img

    let oldUser = {
        status: false,
        name: edForm['name'].value,
        company: edForm['select'].value,
        price: Number(edForm['price'].value),
        text: edForm['text'].value,
        img: avatar
    }

    editUser(id, oldUser)
    edModal.close()
}

file64(edForm['img'], edForm.querySelector('.edit-img-preview'))

async function editUser(id, oldUser) {
    try {
        await axios.put(`${API}/${id}`, oldUser)
        admin()
    } catch (error) {
        console.log(error)
    }
}










// info
let infoModal = document.querySelector('.info-modal')
let infoClose = document.querySelector('.info-modal-close-btn')
let infoImg = document.querySelector('.info-img')
let infoName = document.querySelector('.info-name')
let infoCompany = document.querySelector('.info-company')
let infoPrice = document.querySelector('.info-price')
let infoText = document.querySelector('.info-text')

async function infoUser(id) {
    infoModal.showModal()

    try {
        let {data} = await axios.get(`${API}/${id}`)
        infoImg.src = data.img
        infoName.textContent = data.name
        infoCompany.textContent = data.company
        infoPrice.innerHTML = `$${data.price.toFixed(2).replace('.', ',')}`
        infoText.textContent = data.text
    } catch (error) {
        console.log(error)
    }
}

infoClose.onclick = () => {
    infoModal.close()
}