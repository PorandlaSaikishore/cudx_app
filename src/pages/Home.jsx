import React from 'react'
import Menu from "../components/Menu"
import Service from "./Service"
import Access from "./Access"
import ExploreData from "./ExploreData"
import PublishData from "./PublishData"
import PopularData  from './PopularData'
import TrendingSearch from './TrendingSearch'
import ProductsData from './ProductsData'
import BrowseData from './BrowseData'
import Footer from '../components/Footer'

const Home = () => {
    return (
        <div className='background-color'>
            <Menu />
            <Service />
            <Access />
            <ExploreData />
            <PublishData />
            <PopularData />
            <TrendingSearch />
            <ProductsData />
            <BrowseData />
            <Footer />
        </div>
    )
}

export default Home