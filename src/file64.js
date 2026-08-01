export function file64(inp, img){
    inp.onchange = () => {
        let file = inp.files[0]
        if(!file) return true
        img.src = URL.createObjectURL(file)
    }
}

export function toBase64(file){
    return new Promise((res, rej) => {
        let reader = new FileReader()
        reader.onload = () => res(reader.result)
        reader.onerror = rej
        reader.readAsDataURL(file)
    })
}