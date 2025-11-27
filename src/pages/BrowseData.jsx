import { useState, useEffect } from "react";
import httpexploredata from "../js/http-exploredata.js"
import "../styles/ExploreData.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircle} from '@fortawesome/free-solid-svg-icons'
const BrowseData = () => {

   const [exploreData, setExploreData] = useState([])

     useEffect(() => {
    allCards()
  }, [])


  function allCards() {
    httpexploredata.get(`/exploreData/getAllExploreData`)
      .then((response) => {
        console.log("API Values DCards: : ", response.data)
setExploreData(response.data)

      }).catch((e) => {
        console.log(e.response)
      })
  } 
  return (
    <div className="content-margin" style={{paddingTop:48}}>
        <div style={{fontSize:32,fontWeight:700, color:"#394856",marginBottom: 12}}>Browse data by use case</div>
        <div style={{fontSize:16,fontWeight:500, color:"#5c7284"}}>Find the right data from multiple use cases.</div>
        <div style={{marginTop: 24, display:"flex", alignItems:"center", gap:10,flexWrap:"wrap"}}>
        {exploreData.map((data) => {
        return (  <div className="tag-label"><FontAwesomeIcon icon={faCircle} style={{color: "#1371c3",fontSize: 10,paddingRight: 5}} />{data.DataText}</div>)})}
        </div>
    </div>
  )
}

export default BrowseData