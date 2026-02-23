import React from 'react'
import Sectiom1 from '../components/Sectiom1'
import Cards from '../components/Cards'
import StateAnnouncements from '../components/StateAnnouncements'
import Features from '../components/Features'
import People from '../components/People'
import Gallery from '../components/Gallery'
import Table from '../components/Table'
import Footer from '../components/Footer'
import Info from '../components/Info'
import VillageComments from '../components/VillageComments'
import TeamMembers from '../components/TeamMembers'
// import CommunityNetworking from '../components/CommunityNetworking'

const Home = () => {
  return (
   <>
   {/* <h1>Home page</h1> */}
   <Sectiom1/>
   <Info/>
   <Table/>
   {/* <Features/> */}
   <StateAnnouncements/>
   <People/>
   <Gallery/>
   <VillageComments/>
   <TeamMembers/>
   {/* <Footer/> */}
   </>
  )
}

export default Home

