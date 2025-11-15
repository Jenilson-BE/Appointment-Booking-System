import React from 'react'
import Header from '../components/Header'
import SpecialituMenu  from '../components/SpecialityMenu'
import TopDoctors from '../components/TopDoctors'
import Banner from '../components/Banner'


const Home = () => {
  return (
    <div>
      <Header />
      <SpecialituMenu  />
      <TopDoctors />
      <Banner />
    </div>
  )
}

export default Home