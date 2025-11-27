import React from 'react'
import "../styles/Service.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck} from '@fortawesome/free-solid-svg-icons'

const Service = () => {
    return (
        <div style={{ marginTop: "3%", marginTop:"48px", marginBottom: "48px"}} className='container content-margin'>
            <div class="grid-four-columns grid-col-gap-lg grid-row-gap-md">
                <div class="landing-page__benefit-box "><p class="header"><FontAwesomeIcon icon={faCircleCheck} style={{color: "#44caa2", marginRight: 10}} />Transparent</p>
                    <span class="explanation">
                        We give you an overview on thousands of data providers. You get the full picture.
                    </span></div>
                    <div class="landing-page__benefit-box"><p class="header"><FontAwesomeIcon icon={faCircleCheck} style={{color: "#44caa2", marginRight: 10}} />Convenient</p>
                    <span class="explanation">
                    Preview data samples instantly and find pricing information that help you to benchmark.
                    </span></div>

                    <div class="landing-page__benefit-box"><p class="header"><FontAwesomeIcon icon={faCircleCheck} style={{color: "#44caa2", marginRight: 10}} />Helpful</p>
                    <span class="explanation">
                    Get complimentary sourcing advice by our team of data acquisition specialists.
                    </span></div>

                    <div class="landing-page__benefit-box"><p class="header"><FontAwesomeIcon icon={faCircleCheck} style={{color: "#44caa2", marginRight: 10}} />Free-of-charge</p>
                    <span class="explanation">
                    Our service is free for you. We’re paid by the provider in case you make a purchase.
                    </span></div>


            </div>
        </div>
    )
}

export default Service