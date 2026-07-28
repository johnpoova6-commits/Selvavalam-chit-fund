

import './Home.css';
import './css/Aboutmain.css'
import './css/Avilableplan.css'
import './css/Whychoose.css'
import './css/Certificate.css'
import './css/Benefit.css'
import  './css/Legal.css'
import './css/Whymembertrust.css'
import  './css/Testimonial.css'
import   './css/FAQ.css'
import   './css/CTA.css'
import    './css/Howitwork.css'
import './css/Savinghero.css'
import './css/Plandetail.css'
import  './css/About.css'
import './css/Plan.css'
import './css/Mission.css'
import './css/Videofeedpack.css'
import './css/Videosucess.css'
import './css/Videoimpact.css'
import Legal from './Legal';
import Testimonial from './Testimonial';
import FAQ from './FAQ';
import Benefit from './Benefit';

import Certificate from './Certificate';
import Whychoose from './Whychoose';
import Whymembertrust from './Whymembertrust';
import Hero from './Hero';
import Aboutmain from './Aboutmain';
import Avilableplans from './Avilableplans';
import CallCTA from './CallCta';
import Howitwork from './Howitwork';

// import Seo from '../components/Seo';


const Home = () => {
  return (
    <div className="home">
     <Hero/>
           <Aboutmain/>
      <Whychoose/>     
     <Avilableplans/>  
     <Certificate/>
      <Howitwork/>     
     <Benefit/>
     <Whymembertrust/>
      <Legal/>  
      <Testimonial/>
        <FAQ/>   
          
  <CallCTA/> 
        {/*
*/}
    </div>
  );
};

export default Home;
