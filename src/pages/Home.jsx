import { useEffect } from "react"
import { useState } from "react"
import axios from "axios"
import Card from "../components/Card"
function Home() {
  const [data, setData] = useState([])
  useEffect(() => {
    const fetchData = async () => {
      try{
        const res = await axios.get('https://fakestoreapi.com/products?limit=8')
        setData(res.data)
        console.log(res.data)
      }catch (error) {
        console.log('Error: ', error)
      }
    } 
    fetchData()

  },[])
  
  return (
    <div className="font-jost">
      <div className="bg-[url('https://images.unsplash.com/photo-1779406165962-7df12de281b1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-secondary bg-center bg-cover lg:bg-contain bg-no-repeat flex items-center h-screen px-4 lg:px-40 ">
        <div>
          <h2 className="text-xl font-bold">New Collection</h2>
          <h1 className="text-1xl lg:text-4xl font-bold mb-2">Luxury Without <br />Labels</h1>
          <p>Explore New-in Products and best sellers</p>
          <button className="bg-primary text-white py-2 px-6 rounded-md mt-4">View Collection</button>
        </div>

      </div>
      <div className="my-20 max-w-[90%] lg:max-w-5xl mx-auto">
        <h2 className="text-center text-3xl font-bold">Best Seller</h2>
        <p className="text-center">Explore our best seller products</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
        {
          data?.map(item => (
             <Card key={item.id} data={item}/>
          ))
        }
       

        

      </div>
      <div className="flex justify-center mt-8">
        <button className="bg-transparent px-8 py-2 border border-primary hover:bg-primary hover:text-white transition-all">Explore More</button>
      </div>

    </div>
  )
}

export default Home