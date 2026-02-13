import axios from "axios"
import "./Header.css"
import { useEffect, useState } from "react"
import "./Header.css"

const Header = () => {
    const [data, setData] = useState([])

    useEffect(() => {
        axios
            .get("https://jsonplaceholder.typicode.com/users")
            .then(res => {setData(res.data) })
            .catch(err => { console.error(err)
            })
    }, [])

    return (
        <div className="container">
            {data.map((item) => (
                <div className="carts" key={item.id}>
                    <p>{item.name}</p>
                    <p>{item.email}</p>
                    <p>{item.phone}</p>
                </div>
            ))} 
             </div>
    )
}

export default Header
