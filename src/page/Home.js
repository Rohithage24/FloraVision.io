import React from 'react'
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import TrendingSection from '../components/TrendingSection';
import Footer from '../components/Footer';
import TopSellingPlants from '../components/TopSellingPlants';
import CustomerReview from '../components/CustomerReview';
import OurBest from '../components/OurBest';

export default function Home() {

  return (
   <>
   <div className='page-1'>
   <Hero />
   <TrendingSection />
   </div>
   <div className='page-2'>
   <TopSellingPlants />
   <CustomerReview />
   <OurBest />
   <Footer />
   </div>
   
   </>
  )
}
