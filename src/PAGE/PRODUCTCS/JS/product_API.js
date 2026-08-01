import axios from '../../../../node_modules/axios/dist/esm/axios.js';
let API = 'http://localhost:3000/users'
import { homeUser } from './product_DOM.js'

let search = document.querySelector('.search-input')
let price = document.querySelector('.price-range')
let dollar = document.querySelector('.price-value')
let time = null
let link = document.querySelectorAll('.company-link')
let company = ''


export default async function home() {
    search$()
}



async function search$() {
    try {
        let params = {
            "name:contains": search.value.trim(),
            price_lte: price.value
        }

        if (company !== '') {
            params.company = company
        }

        let { data } = await axios.get(API, { params })
        homeUser(data)
    } catch (error) {
        console.log(error)
    }
}

search.oninput = () => {
    clearTimeout(time)
    time = setTimeout(search$, 500)
}

price.oninput = () => {
    dollar.innerHTML = `Value: $${price.value}`
    search$()
}

link.forEach(elem => {
    elem.onclick = () => {
        company = elem.textContent == "All" ? '' : elem.textContent
        search$()
    }
})