import { useEffect } from "react";
import { useState } from "react";
import "../../styles/Home.css"
import {db} from "../../config/firebase.js"
import { collection, getDocs } from "firebase/firestore"


const Main = () => {
    const [productos, setProductos] = useState([])

    const productosRef = collection(db, "productos");

    const fetchingProductos = async () => {
        const snapshot = await getDocs(collection(db, "productos"));
        const docs = snapshot.docs.map((doc) => doc.data());
        setProductos(docs);
    }

    useEffect(() => {
        fetchingProductos()
    },[])

    return(
        <main>
            <section className="banner">
                <h1>Bienvenidos a la tienda</h1>
                <h2>Los mejores precios de la ciudad</h2>
            </section>
            <section className="productList">
                {
                    productos.length === 0 && <p>No hay productos.</p>
                }
                {
                    productos.map((producto) => {
                        return(
                            <div className="product" key={producto.id}>
                                <h2>{producto.title}</h2>
                                <p>{producto.price}</p>
                                <p>{producto.description}</p>   
                                <button>Comprar</button>
                            </div>
                        )
                    })
                }
            </section>
        </main>
    )
}

export default Main