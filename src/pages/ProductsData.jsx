import {useState, useEffect} from 'react'
import httpexploredata from "../js/http-exploredata.js"
import "../styles/ProductData.css"
import ims from "../image/card_img.png"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar} from '@fortawesome/free-solid-svg-icons'
import popularGateway from '../image/popular_data_gateway.png'

const ProductsData = () => {

    const [popularData, setPopularData] = useState([])

    useEffect(() => {
        allCards()
    }, [])


    function allCards() {
        httpexploredata.get(`/exploreData/getAllProductsData`)
            .then((response) => {
                console.log("API Values DCards: : ", response.data)
                setPopularData(response.data)

            }).catch((e) => {
                console.log(e.response)
            })
    }
  return (
    <div className='content-margin' style={{paddingTop: 48}}>
         <div style={{fontSize:32,fontWeight:700, color:"#394856",marginBottom: 12}}>Popular Data Gateways</div>
        <div style={{fontSize:16,fontWeight:500, color:"#5c7284"}}>Choose the right gateway to purchase the data. Preview data samples and compare pricing options.</div>
            {/* <div class="grid-three-columns grid-col-gap-sm grid-row-gap-md m-t-sm">
            {popularData.map((data) => {
            return (<div class="card--vertical card">
               
                <div style={{fontSize:28,fontWeight:600}}>{data.companyName}</div>
                <div style={{display:"flex"}}><div style={{color:"#6b7280",fontSize: 12, fontWeight:400,paddingRight: 10}}>By {data.companyName}</div><div style={{fontSize:14,fontWeight:600,paddingRight: 10}}><FontAwesomeIcon icon={faStar} style={{color: "#e8c74f",}} />{data.rating}</div> </div>
                 <div style={{marginTop: 24, display:"flex", alignItems:"center", gap:10,flexWrap:"wrap"}}>
                        {data.productService.map((ser) => {
                        return (  <div className={ser.service.toLowerCase().includes("free") ? "tag-label-free" : "tag-label-products"} >{ser.service}</div>)})}
                        </div>
                
                <div className='card-cta-button'>View Provider</div>
                </div>)
        })}
        </div> */}
        <div style={{width: "90%"}}><img src={popularGateway} alt="gateway" /></div> 
    </div>
  )
}

export default ProductsData