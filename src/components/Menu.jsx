import React from 'react'
import "../styles/Menu.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faList, faChevronDown } from '@fortawesome/free-solid-svg-icons'


const Menu = () => {
    return (
        <div className='section-1'>
            <div className='content-margin'>
                <div className='menu-header'>
                    <div className='menu-header'>

                        <div className='menu-items'>
                            <div className="dropdown-content">
                                <div className="dropdown-item">Account Data
                                    <div class="submenu">
                                        <div class="submenu-item">Sub A1</div>
                                        <div class="submenu-item">Sub A2</div>
                                    </div>
                                </div>
                                <div className="dropdown-item">Member Data</div>
                                <div className="dropdown-item">Product Data</div>
                                <div className="dropdown-item">Operator Data</div>
                                <div className="dropdown-item">Channel Data</div>
                            </div>
                            <FontAwesomeIcon icon={faList} /><span style={{ paddingLeft: "5px 0px 5px 0px" }}>All Catagories</span><FontAwesomeIcon icon={faChevronDown} /></div>
                        <div className='menu-items'>Use Cases</div>
                        <div className='menu-items'>Data sets</div>
                        <div className='menu-items'>Contributors</div>
                        <div className='menu-items'>Providers</div>
                    </div>
                    <div className='menu-header'>
                        <div className='menu-items' >Join as a provider</div>
                        <div className='menu-items'>Sign in</div>
                    </div>
                </div>
            </div>
            <div className='content-margin'>
                <div className='menu-header'>
                    <div className='menu-header'>
                        <div className='logo-left' style={{ fontSize: "32px", fontWeight: 700 }}>Credit Union Data Exchange
 </div>
                    </div>
                    <div className='menu-header'>
                        <div className='logo-right'>AI chat</div>
                        <div className='logo-right'>Post your data request</div>
                    </div>
                </div>
            </div>
            <div className='hero-content content-margin'>
                <div className='hero-content-text'>The #1 Credit Union Marketplace</div>
                <div className='hero-content-main-text'>Find the right Credit union data, <span className='green-underline'>effortlessly</span>.</div>
                <div className='hero-content-subheader'>The easy way to find and compare data products from 9 million members trusted data providers worldwide.</div>
            </div>

            <div class="content-margin menu-header">
                <div className="search-container">
                    <input type="text" placeholder="Search for data" className="search-input" />
                    <button className="search-btn">Search</button>
                </div>
                <div >
                    <div style={{ border: "1px solid white", padding: "10px", borderRadius: "5px", marginTop: "40px", color: "white", fontWeight: 600, cursor:"pointer" }} >Join as provider</div>
                </div>
            </div>
            <div class="content-margin" style={{ paddingTop: 64 }}>
                <div style={{ textTransform: "upper", fontSize: 12, fontWeight: 700, color: "white" }}>Partnered with data providers leading in quality & compliance:</div>
                <div style={{ display: "flex", alignItems: "center", gap: "10%", padding: "80px 0px 48px 0" }}>
                    <div style={{ fontSize: 24, color: "white", fontWeight: 600 }}>Account Data</div>
                    <div style={{ fontSize: 24, color: "white", fontWeight: 600 }}>Member Data</div>
                    <div style={{ fontSize: 24, color: "white", fontWeight: 600 }}>Transactions Data</div>
                    <div style={{ fontSize: 24, color: "white", fontWeight: 600 }}>Branch Data</div>
                </div>

            </div>
        </div>
    )
}

export default Menu