import React from 'react'
import "../styles/Footer.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faLinkedinIn} from '@fortawesome/free-solid-svg-icons'
import linkedin from "../image/linkedin.png"

const Footer = () => {
  return (
    <div className='footer' style={{paddingTop: 48}}>
        <div className='content-margin'>
            <div class="grid-five-columns">
                <div><div style={{fontSize:12,fontWeight:700,paddingBottom:15}}>Popular Categories</div>
                <div style={{fontSize:12,fontWeight:600,color:"#5c7284",paddingBottom:15}}>Geospatial Data</div>
                <div style={{fontSize:12,fontWeight:600,color:"#5c7284",paddingBottom:15}}>Commerece Data</div>
                <div style={{fontSize:12,fontWeight:600,color:"#5c7284",paddingBottom:15}}>Financial Data</div>
                <div style={{fontSize:12,fontWeight:600,color:"#5c7284",paddingBottom:15}}>Company Data</div>
                <div style={{fontSize:12,fontWeight:600,color:"#5c7284",paddingBottom:15}}>Real Estate Data</div>
                </div>

                  <div><div style={{fontSize:12,fontWeight:700,paddingBottom:15}}>Popular Categories</div>
                <div style={{fontSize:12,fontWeight:600,color:"#5c7284",paddingBottom:15}}>Geospatial Data</div>
                <div style={{fontSize:12,fontWeight:600,color:"#5c7284",paddingBottom:15}}>Commerece Data</div>
                <div style={{fontSize:12,fontWeight:600,color:"#5c7284",paddingBottom:15}}>Financial Data</div>
                <div style={{fontSize:12,fontWeight:600,color:"#5c7284",paddingBottom:15}}>Company Data</div>
                <div style={{fontSize:12,fontWeight:600,color:"#5c7284",paddingBottom:15}}>Real Estate Data</div>
                </div>

                  <div><div style={{fontSize:12,fontWeight:700,paddingBottom:15}}>Popular Categories</div>
                <div style={{fontSize:12,fontWeight:600,color:"#5c7284",paddingBottom:15}}>Geospatial Data</div>
                <div style={{fontSize:12,fontWeight:600,color:"#5c7284",paddingBottom:15}}>Commerece Data</div>
                <div style={{fontSize:12,fontWeight:600,color:"#5c7284",paddingBottom:15}}>Financial Data</div>
                <div style={{fontSize:12,fontWeight:600,color:"#5c7284",paddingBottom:15}}>Company Data</div>
                <div style={{fontSize:12,fontWeight:600,color:"#5c7284",paddingBottom:15}}>Real Estate Data</div>
                </div>

                  <div><div style={{fontSize:12,fontWeight:700,paddingBottom:15}}>Vendor Solution</div>
                <div style={{color:"white",backgroundColor:"blue",borderRadius:5,textAlign:"center", padding:10,width:"70%",fontWeight:700}}>join as provider</div>
                
                </div>

                  <div><div style={{cursor:"pointer"}}><img src={linkedin} width={40} height={40} onClick={()=> {window.open("https://www.linkedin.com/company/datarade/")}}/></div>

                </div>
                
                
            </div>
        </div>
        </div>
  )
}

export default Footer