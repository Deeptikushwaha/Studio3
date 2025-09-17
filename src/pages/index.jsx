import Layout from "./Layout.jsx";

import Marketplace from "./Marketplace";

import Cart from "./Cart";

import Vendors from "./Vendors";

import Discover from "./Discover";

import Studio from "./Studio";

import Category from "./Category";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Marketplace: Marketplace,
    
    Cart: Cart,
    
    Vendors: Vendors,
    
    Discover: Discover,
    
    Studio: Studio,
    
    Category: Category,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Marketplace />} />
                
                
                <Route path="/Marketplace" element={<Marketplace />} />
                
                <Route path="/Cart" element={<Cart />} />
                
                <Route path="/Vendors" element={<Vendors />} />
                
                <Route path="/Discover" element={<Discover />} />
                
                <Route path="/Studio" element={<Studio />} />
                
                <Route path="/Category" element={<Category />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}