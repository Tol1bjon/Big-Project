let API = 'http://localhost:3000/users'
import { getUser } from './DOM.js'
import axios from '../../../../node_modules/axios/dist/esm/axios.js';


export default async function get() {
    try {
        let {data} = await axios.get(API)
        getUser(data)
    } catch (error) {
        console.log(error)
    }
}