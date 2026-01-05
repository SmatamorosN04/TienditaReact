import Layout from "../../components/layout/index.jsx";
import Card from "../../components/Card/index.jsx";
import {useState, useEffect} from "react";

function Home() {
    const [items, setItems] = useState(null)
    useEffect(() => {
        fetch('https://api.escuelajs.co/api/v1/products')
        .then(response =>response.json())
            .then(data => setItems(data))
    },[])
    return(
        <Layout>
            Home
            <div className='grid grid-cols-4 gap-3 w-full max-w-5xl'>
                {items?.map(item => (
                <Card key={item.id} data={item}/>))
                }
            </div>

        </Layout>
    )
}
export default Home