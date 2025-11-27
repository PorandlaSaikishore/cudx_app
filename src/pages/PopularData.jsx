import {useState, useEffect} from 'react'
import httpexploredata from "../js/http-exploredata.js"
import "../styles/PopularData.css"
import ims from "../image/card_img.png"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faStar} from '@fortawesome/free-solid-svg-icons'
import providerImg from '../image/popular_data_providers.png'

const PopularData = () => {
    const [popularData, setPopularData] = useState([])

    useEffect(() => {
        allCards()
    }, [])


    function allCards() {
        httpexploredata.get(`/exploreData/getAllPublishData`)
            .then((response) => {
                console.log("API Values DCards: : ", response.data)
                setPopularData(response.data)

            }).catch((e) => {
                console.log(e.response)
            })
    }
    return (
        <div className='content-margin' style={{paddingTop: 48}}>
             <div style={{fontSize:32,fontWeight:700, color:"#394856",marginBottom: 12}}>Popular data providers</div>
        <div style={{fontSize:16,fontWeight:500, color:"#5c7284"}}>Find the right strategic data supplier for your business. Compare more than 2,000+ providers.</div>
          <div style={{width: "90%"}}><img src={providerImg} alt="provider" /></div> 
            {/* <div class="grid-three-columns grid-col-gap-sm grid-row-gap-md m-t-sm">
            {popularData.map((data) => {
            return (<div class="card--vertical card">
                <div class="provider-card-vertical-component__banner"><img src={ims}/></div>
                <div style={{fontSize:24,fontWeight:500}}>{data.companyName}</div>
                <div style={{display:"flex"}}><div style={{fontSize:14,fontWeight:600,paddingRight: 10}}><FontAwesomeIcon icon={faStar} style={{color: "#e8c74f",}} />{data.rating}</div> <div style={{fontSize:14,color:"#5c7284",fontWeight:400}}> {data.review} Reviews</div></div>
                <div style={{color:"#6b7280",fontSize: 12, fontWeight:400}}>Coverage</div>
                <div className='provider-review-card'>
                    <div className='provider-review-card__header'>
                    <div className='provider-review-card__image'>B</div>
                   <div> <div style={{fontSize:18, fontWeight:600}}>{data.reviewerName}</div>
                     <div style={{fontSize:12}}>{data.reviewerCompany}</div>
                     </div>
                    <div>{data.reviewerRating}<FontAwesomeIcon icon={faStar} style={{color: "#e8c74f",}} /></div>
                    
                    </div>
                    <div style={{color:"#394856"}}>{data.reviewerFeedback.length > 100 ? data.reviewerFeedback.slice(0, 100) + "..." : data.reviewerFeedback}</div>
                </div>
                <div className='card-cta-button'>View Provider</div>
                </div>)
        })}
        </div> */}
        </div>
    )
}

export default PopularData