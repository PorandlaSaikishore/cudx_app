import {useState, useEffect} from 'react'
import httpexploredata from "../js/http-exploredata.js"
import "../styles/TrendingSearch.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass} from '@fortawesome/free-solid-svg-icons'

const TrendingSearch = () => {
      const [trendingData, setTrendingData] = useState([])

    useEffect(() => {
        allCards()
    }, [])


    function allCards() {
        httpexploredata.get(`/exploreData/getAllTrendingSearch`)
            .then((response) => {
                console.log("API Values DCards: : ", response.data)
                setTrendingData(response.data)

            }).catch((e) => {
                console.log(e.response)
            })
    }
  return (
    <div className='content-margin' style={{paddingTop: 48}}>
          <div style={{fontSize:32,fontWeight:700, color:"#394856",marginBottom: 12}}>Trending searches</div>
        <div style={{fontSize:16,fontWeight:500, color:"#5c7284"}}>Every day, thousands of users use CUDX to find datasets with reliable, up-to-date data.</div>
           <div style={{marginTop: 24, display:"flex", alignItems:"center", gap:10,flexWrap:"wrap"}}>
        {trendingData.map((data) => {
        return (  <div className="search-tag--large search-tag"><FontAwesomeIcon icon={faMagnifyingGlass} />{data.searchName}</div>)})}
        </div>
           
    </div>
  )
}

export default TrendingSearch