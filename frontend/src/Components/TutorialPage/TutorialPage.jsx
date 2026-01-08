import React, { useState, useEffect } from 'react';
import './TutorialPage.css'
import hero_bg2 from '../Images/hero_bg2.png';


// Add 6 more images for hero carousel
import hero1 from '../Images/hero1alt.png';
import hero2 from '../Images/hero2.png';
import hero3 from '../Images/hero3.jpg';
import hero4 from '../Images/hero4.jpg';
import hero5 from '../Images/hero5.jpg';
import hero6 from '../Images/hero6.jpg';

// Icon imports for each category
import iconCrop from '../Images/croprotation.png';
import iconDrip from '../Images/drip1.png';
import iconDairy from '../Images/dairy.png';
import iconApiculture from '../Images/apii.png';
import iconPest from '../Images/pest.png';
import iconPoultry from '../Images/egggga.png';
import iconOrganic from '../Images/org.png';
import iconPollination from '../Images/pollination.png';

// Tutorial images
import imgOrganic from '../Images/orggi.jpg';
import imgHoney from '../Images/appii.jpg';
import imgDairy from '../Images/milk.jpg';
import imgSprinkler from '../Images/sprink.jpeg';
import imgdrip from '../Images/drip11.jpg';
import imgdrip2 from '../Images/drip2.jpg';
import imgdripp from '../Images/drip13.jpg';
import imgdairy2 from '../Images/dairy12.jpg';
import imgdairy3 from '../Images/dairy13.jpg';
import imghoney1 from '../Images/honey11.jpg';
import imghoney2 from '../Images/honey12.jpg';
import imgkoli from '../Images/koli11.jpg';
import imgegg from '../Images/egg11.jpg';
import imgcross from '../Images/cross11.jpg';
import imgorga from '../Images/orga11.jpg';
import imgcroprota from '../Images/croprota.jpeg'
import aa1 from '../Images/aa1.jpeg'
import aa2 from '../Images/aa2.jpg'
import aa3 from '../Images/aa3.jpg'
import aa4 from '../Images/aa4.jpg'
import aa5 from '../Images/aa5.jpg'
import aa6 from '../Images/aa6.jpg'
import aa7 from '../Images/aa7.jpg'
import ahoney1 from '../Images/ahoney1.jpg'
import ahoney2 from '../Images/ahoney2.jpg'
import ahoney3 from '../Images/ahoney3.jpg'
import ahoney4 from '../Images/ahoney4.jpg'
import acr1 from '../Images/acr1.jpg'
import acr2 from '../Images/acr2.jpg'
import acr3 from '../Images/acr3.jpg'
import acr4 from '../Images/acr4.jpg'
import adr1 from '../Images/adr1.jpg'
import dr2 from '../Images/dr2.jpg'
import adr3 from '../Images/adr3.jpg'
import adf1 from '../Images/adf1.jpg'
import adf2 from '../Images/adf2.jpg'
import adf3 from '../Images/adf3.jpg'
import adf4 from '../Images/adf4.jpg'
import apf1 from '../Images/apf1.jpg'
import apf2 from '../Images/apf2.jpg'
import apf3 from '../Images/apf3.jpg'
import apf4 from '../Images/apf4.jpg'
import aps1 from '../Images/aps1.jpg'
import aps2 from '../Images/aps2.jpg'
import aps3 from '../Images/aps3.jpg'
import oc1 from '../Images/oc1.jpg'
import oc2 from '../Images/oc2.jpg'
import scr1 from '../Images/scr1.jpg'
import scr2 from '../Images/scr2.jpg'
import scr3 from '../Images/scr3.jpg'
import scr4 from '../Images/scr4.jpg'
import sdi from '../Images/sdi.jpg'
import sdi2 from '../Images/sdi2.jpg'
import sdi3 from '../Images/sdi3.jpg'
import sog1 from '../Images/sog1.jpg'
import sog2 from '../Images/sog2.jpg'
import sog3 from '../Images/sog3.jpg'




const TutorialPage = () => {
  const categories = [
    { name: "Crop Rotation", icon: iconCrop },
    { name: "Drip Irrigation", icon: iconDrip },
    { name: "Dairy Farming", icon: iconDairy },
    { name: "Apiculture", icon: iconApiculture },
    { name: "Pest Control", icon: iconPest },
    { name: "Poultry Farming", icon: iconPoultry },
    { name: "Organic Farming", icon: iconOrganic },
    { name: "Cross Pollination", icon: iconPollination }
  ];

  const [activeCategory, setActiveCategory] = useState(null);

  


  const tutorials = [
    {
      title: "How to Start an Organic Farming Business",
      date: "8 months ago",
      views: "726k",
      img: imgOrganic,
      link: "https://www.youtube.com/watch?v=8iWM7bcgzcE"
    },
    {
      title: "Honey Bee Farming (Apiculture)",
      date: "9 months ago",
      views: "3.3M",
      img: imgHoney,
      link: "https://www.youtube.com/watch?v=MUrUYHWdVuo"
    },
    {
      title: "Modern Poultry farm",
      date: "7 months ago",
      views: "4.3M",
      img: imgkoli,
      link: "https://www.youtube.com/watch?v=7BoUeZjHahA"
    },
    {
      title: "Sprinkler Irrigation System",
      date: "4 months ago",
      views: "1.9M",
      img: imgSprinkler,
      link: "https://www.youtube.com/watch?v=hEuHCKhk2cM"
    },
    {
      title: "Pest Control for Precision Agriculture",
      date: "Sep 5, 2021",
      views: "5.2K",
      img: imgdrip,
      link: "https://www.youtube.com/watch?v=yAYrwo6_U10"
    },
    {
      title: "Honey Bee Colony Setup",
      date: "Jul 20, 2022",
      views: "467.1K",
      img: imgdrip2,
      link: "https://youtu.be/x-E-KArFAww?si=Fj5hLgox-4EEaLfU"
    },
    {
      title: "Drip Irrigation : Assembly and Installation",
      date: "Nov 18, 2023",
      views: "1.5K",
      img: imgdripp,
      link: "https://www.youtube.com/watch?v=f_YpEhEN16g"
    },
    {
      title: "Next Level Dairy Farming",
      date: "Sep 5, 2021",
      views: "5.2K",
      img: imgdairy2,
      link: "https://www.youtube.com/watch?v=jjGNt93JA-o"
    },
    {
      title: "2400 Jerseys on This Beautiful California Dairy Farming!",
      date: "Jul 20, 2022",
      views: "4.1K",
      img: imgdairy3,
      link: "https://www.youtube.com/watch?v=wpGia7uC_I0"
    },
    {
      title: "Apiculture : The future of Bee keeping",
      date: "Nov 18, 2023",
      views: "1.5K",
      img: imghoney1,
      link: "https://www.youtube.com/watch?v=RFdwtUVwFKE"
    },
    {
      title: "Apiculture : Management techniques",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: imghoney2,
      link: "https://www.youtube.com/watch?v=dzf2a0mcCvE"
    },
    {
      title: "Dairy Farming : Extract 450 liyres of milk",
      date: "Sep 5, 2021",
      views: "5.2K",
      img: imgDairy,
      link: "https://www.youtube.com/watch?v=v-4tWtvwR7k"
    },
    {
      title: "Poultry Farming : Farm with no smell!",
      date: "Jul 20, 2022",
      views: "4.1K",
      img: imgegg,
      link: "https://www.youtube.com/watch?v=b7GdKtEMhgc"
    },
    {
      title: "Cross Pollination : Techniques and Conduction",
      date: "Nov 18, 2023",
      views: "1.5K",
      img: imgcross,
      link: "https://www.youtube.com/watch?v=kxdtjLN2Qy8"
    },
    {
      title: "Organic Pest Control",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: imgorga,
      link: "https://www.youtube.com/watch?v=cdef9900"
    },
     {
      title: "High Returns Through Dairy Farming",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: adf3,
      link: "https://www.youtube.com/watch?v=cdef9900"
    },
    //////////////////////////////////
     {
      title: "Sustainable Pest Control Methods",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: aps2,
      link: "https://www.youtube.com/watch?v=cdef9900"
    },
    {
      title: "Organic Farming - The Future of Farming",
      date: "8 months ago",
      views: "726k",
      img: oc1,
      link: "https://www.youtube.com/watch?v=mkEsLdNKlPM"
    },
    
    {
      title: "Modern Dairy Farming",
      date: "7 months ago",
      views: "4.3M",
      img: adf1,
      link: "https://www.youtube.com/watch?v=SH_wdC4TJ5k"
    },
    {
      title: "Organic Farming : Pros and Cons",
      date: "9 months ago",
      views: "3.3M",
      img: oc2,
      link: "https://www.youtube.com/watch?v=SOcxRMOjXWY"
    },
    //////
     {
      title: "Expert Pest Control Solutions!",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: aps3,
      link: "https://www.youtube.com/watch?v=cdef9900"
    },
    {
      title: "Smart Farming with Drip Irrigation",
      date: "4 months ago",
      views: "1.9M",
      img: adr3,
      link: "https://www.youtube.com/watch?v=FJF49lb23b8"
    },
    {
      title: "Advanced Apiculture for Beekeepers",
      date: "Sep 5, 2021",
      views: "5.2K",
      img: ahoney1,
      link: "https://www.youtube.com/watch?v=9ItlOFLTUAs"
    },
    {
      title: "Better Soil Through Crop Rotation",
      date: "Jul 20, 2022",
      views: "467.1K",
      img: acr4,
      link: "https://www.youtube.com/watch?v=64YapgN6G2w"
    },
    {
      title: "Boost Productivity Using Drip Irrigation",
      date: "Nov 18, 2023",
      views: "1.5K",
      img: dr2,
      link: "https://www.youtube.com/watch?v=SqPf4B9oD4U"
    },
    {
      title: "Boost Soil Fertility Crop through Rotation",
      date: "Sep 5, 2021",
      views: "5.2K",
      img: acr3,
      link: "https://www.youtube.com/watch?v=bL2Y_JZtopY"
    },
    {
      title: "Apiculture: Nature’s Sweet Business",
      date: "Jul 20, 2022",
      views: "4.1K",
      img: ahoney2,
      link: "https://www.youtube.com/watch?v=db2fgPEs4ks"
    },
    {
      title: "Healthy Fields, Crop Rotation Works!",
      date: "Nov 18, 2023",
      views: "1.5K",
      img: acr2,
      link: "https://www.youtube.com/watch?v=Q-1P5chL8J8"
    },
    {
      title: "Learn Profitable Poultry Farming",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: apf4,
      link: "https://www.youtube.com/watch?v=5eFM8OTtQJM"
    },
    {
      title: "Revolutionizing Farming with Drip Irrigation",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: adr1,
      link: "https://www.youtube.com/watch?v=tmEj3MQPlTY"
    },
     {
      title: "Smart Pest Control for Crops",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: aps1,
      link: "https://www.youtube.com/watch?v=cdef9900"
    },
    {
      title:"Eco-Friendly Farming with Crop Rotation",
      date: "Sep 5, 2021",
      views: "5.2K",
      img: acr1,
      link: "https://www.youtube.com/watch?v=XeNA6XdMoF8"
    },
    {
      title: "Modern Techniques in Poultry Farming",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: apf3,
      link: "https://www.youtube.com/watch?v=aZs0luErGNk"
    },
    {
      title: "Beekeeping Success Through Apiculture",
      date: "Jul 20, 2022",
      views: "4.1K",
      img: ahoney3,
      link: "https://www.youtube.com/watch?v=AKKh6k0sVZI"
    },
    {
      title: "Quality Milk, Quality Dairy Farming",
      date: "Nov 18, 2023",
      views: "1.5K",
      img: adf4,
      link: "https://www.youtube.com/watch?v=fhuiKhmDAlI"
    },
    {
      title: "Poultry Farming for High Profits",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: apf2,
      link: "https://www.youtube.com/watch?v=zeSRhgRSRJI"
    },
    {
      title: "Healthy Cows, Profitable Dairy Farming",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: adf2,
      link: "https://www.youtube.com/watch?v=I1Y5GGoWWvs"
    },
     {
      title: "Apiculture: Sweet Returns Guaranteed",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: ahoney4,
      link: "https://www.youtube.com/watch?v=jeFxOUZreXI"
    },
    {
      title: "Profitable Business with Poultry Farming",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: apf1,
      link: "https://www.youtube.com/watch?v=zeSRhgRSRJI"
    },
    {
      title: "Crop Rotation made Simple",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: scr1,
      link: "https://youtu.be/XeNA6XdMoF8?si=EXXl-sTs0kc0Npyy"
    },
    {
      title: "Step-by-Step process to Crop Rotation",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: scr2,
      link: "https://youtu.be/64YapgN6G2w?si=uNgGlgIYCNI9oak-"
    },
    {
      title: "Growing Vegetables - Crop Rotation",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: scr3,
      link: "https://youtu.be/YxcWQnNXCNs?si=_3uq5IeE_c34XsZC"
    },
    {
      title: "Crop Rotation - A way to boost your yields",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: scr4,
      link: "https://youtu.be/xIYsB_2_6go?si=BaDTJLZlnVN3Bge9"
    },
    {
      title: "Drip Irrigation Design Guide",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: sdi,
      link: "https://www.google.com/imgres?q=drip%20irrigation%20youtube&imgurl=https%3A%2F%2Fi.ytimg.com%2Fvi%2FFJF49lb23b8%2Fhq720.jpg%3Fsqp%3D-oaymwEXCK4FEIIDSFryq4qpAwkIARUAAIhCGAE%3D%26rs%3DAOn4CLCQ3Mh4cSmPpB5EWuKtvOgQzxGUNQ&imgrefurl=https%3A%2F%2Fwww.youtube.com%2Fplaylist%3Flist%3DPLWFC4jLbQV2khJxYB3AhsX4V4gx8puseN&docid=0-pooIMKgEy5DM&tbnid=bUb63NoUsjb-uM&vet=12ahUKEwih66m33rePAxWNSGcHHQwDC4AQM3oECCoQAA..i&w=686&h=386&hcb=2&ved=2ahUKEwih66m33rePAxWNSGcHHQwDC4AQM3oECCoQAA"
    },
    {
      title: "Make Drip Irrigation Simply At Home",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: sdi2,
      link: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3Dz2Tt6jbXbqo&psig=AOvVaw1hkuFj_pOzdQePCr3p1Tar&ust=1756822093926000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCOi44cHet48DFQAAAAAdAAAAABAg"
    },
     {
      title: "How to install Drip Irrigation",
      date: "Dec 25, 2020",
      views: "9.2K",
      img: sdi3,
      link: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DRfFPo0jilro&psig=AOvVaw3f1c9Q4AXRpKN5mjB-jKi9&ust=1756822705121000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCKiU--fgt48DFQAAAAAdAAAAABAE"
    },
     {
      title: "What is Organic Farming?",
      date: "Dec 25, 2020",
      views: "9.8K",
      img: sog1,
      link: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DJ8Q-mchsSjc&psig=AOvVaw16eEJtPwqr3c6iqkL5tcHA&ust=1756822915153000&source=images&cd=vfe&opi=89978449&ved=0CBgQjhxqFwoTCMC7v9fht48DFQAAAAAdAAAAABAE"
    },
    {
      title: "Is Organic Farming For You?",
      date: "Dec 25, 2020",
      views: "8.8K",
      img: sog2,
      link: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DmRlVZROH9o8&psig=AOvVaw16eEJtPwqr3c6iqkL5tcHA&ust=1756822915153000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCMC7v9fht48DFQAAAAAdAAAAABAL"
    },
    {
      title: "Organic Farming",
      date: "Dec 25, 2020",
      views: "8.5K",
      img: sog3,
      link: "https://www.google.com/url?sa=i&url=https%3A%2F%2Ffarmerstrend.co.ke%2Ftrending%2Forganic-farming-in-kenya-exploring-the-benefits-and-challenges%2F&psig=AOvVaw16eEJtPwqr3c6iqkL5tcHA&ust=1756822915153000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCMC7v9fht48DFQAAAAAdAAAAABAZ"
    }


    
    
    
  ];

  // ✅ Hero carousel logic
  const heroImages = [hero_bg2, hero1, hero2, hero3, hero4, hero5, hero6];
  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % heroImages.length);
    }, 4000); 
    return () => clearInterval(interval);
  }, [heroImages.length]);

    
const GovSchemeCarousel = () => {
  const schemeImages = [
     { src:aa7, link: "https://raitamitra.karnataka.gov.in/" },
  { src: aa1, link: "https://aimindia.in/rashtriya-krishi-vikas-yojana-pm-rkvy/" },
  { src: aa2, link: "https://namodronedidi.da.gov.in/" },
  { src: aa3, link: "https://pmkisan.gov.in/" },
  { src: aa4, link: "https://csc.gov.in/pmkmy" },
  { src: aa5, link: "https://pmfby.gov.in/cropcoverage/" },
  { src: aa6, link: "https://apthamitra.krishibandhu.in/" },
  ];

  return (
    
    <div
      className="gov-scheme-carousel"
      style={{
        // backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderRadius: "12px",
      }}
    >
      <div className="marquee-track">
        {schemeImages.concat(schemeImages).map((item, index) => (
          <a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={item.src}
              alt="Gov Scheme"
              className="gov-carousel-img"
            />
          </a>
        ))}
      </div>
    </div>
  );
};

  return (
    <div className="tutorial-page">

      <div className="marquee">
        <p>🌱 Welcome to AgriLearn — Where Knowledge Meets Growth 🌾 | Learn Crop Rotation | Modern Dairy Farming | Organic Farming | Apiculture & More 🚜</p>
      </div>

      <header className="hero">
        <div className="hero-text">
          <h1 className="fade-in">Where hands meet soil and hearts meet purpose</h1>
          <p className="slide-in-left">Welcome to a partnership built on trust.</p>
        </div>
        <div className="hero-image">
          <img
            key={currentHero} 
            src={heroImages[currentHero]}
            alt="Hero"
            className="hero-carousel-img"
          />
        </div>
      </header>
      <div className='govtext'><p>Know about Government Schemes</p></div>

      <div className='gov-scheme'>
         <GovSchemeCarousel />

        
      </div>
      
{/* Categories Section */}
<section className="categories-scroll">
  <div className="categories-container">
    {categories.map((cat, index) => (
      <button
        key={index}
        className={`category-btn ${activeCategory === cat.name ? 'active' : ''}`}
        onClick={() =>
          setActiveCategory(activeCategory === cat.name ? null : cat.name)
        }
      >
        <img src={cat.icon} alt={cat.name} className="category-icon" />
        {cat.name}
      </button>
    ))}
  </div>
</section>

{activeCategory && (
  <section className="filtered-videos">
    <h3>{activeCategory} Videos</h3>
    <div className="videos-grid">
      {tutorials
        .filter(vid =>
          vid.title.toLowerCase().includes(activeCategory.toLowerCase())
        )
        .map((vid, idx) => (
          <a
            href={vid.link}
            key={idx}
            className="video-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={vid.img} alt={vid.title} />
            <h3>{vid.title}</h3>
            <p>Uploaded: {vid.date} | Views: {vid.views}</p>
          </a>
        ))}
    </div>
  </section>
)}



<br/>

      <div className='croprot'>
        <p>Explore Our videos</p>
      </div>
    
      <section className="videos">
        {tutorials.map((vid, index) => (
          <a
            href={vid.link}
            key={index}
            className="video-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={vid.img} alt={vid.title} />
            <h3>{vid.title}</h3>
            <p>Uploaded: {vid.date} | Views: {vid.views}</p>
          </a>
        ))}
      </section>
    </div>
  );
};


export default TutorialPage;
