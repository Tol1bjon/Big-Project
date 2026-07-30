let cont = document.querySelector('.card-list')

export function homeUser(user){
    cont.innerHTML = ``

    user.forEach(elem => {
        let box = document.createElement('div')
        box.className = 'card'
        box.innerHTML = `<div class="card-img-place">
            <img src="${elem.img}" alt="">
            <!-- сюда картина товара, например: <img src="images/product-1.jpg" class="card-img" alt=""> -->
          </div>
          <h3 class="card-name">${elem.name}</h3>
          <p class="card-price">$${elem.price.toFixed(2).replace('.', ',')}</p>`
        
        box.onclick = () => {
            localStorage.setItem('info', JSON.stringify(elem))
            location.href = '../PRODUCTCS_PAGE/info.html'
        }

          cont.append(box)
    });
}