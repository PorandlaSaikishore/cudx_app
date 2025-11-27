import React from 'react'
import access from "../image/discover.png"

const Access = () => {
  return (
    <div class="content-margin" style={{paddingBottom: 48, cursor:"pointer"}}>
        <img src={access}  width={1100} onClick={() => window.open("https://www.monda.ai/features/external-data-products?utm_campaign=datarade&utm_medium=banner&utm_source=homepage")}/>
    </div>
  )
}

export default Access