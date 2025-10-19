import { useState, useEffect } from 'react'
import logo from '../assets/logo.svg'
import brain from '../assets/brain_img.svg'
import ParticlesBackground from '../utils/background'
import GlowingDots from '../utils/dots'
import MenuToggler from '../utils/menu-toggler'
import SearchOffcanvas from '../utils/search-toggle'
import { useNavigate } from 'react-router-dom'
import About from '../Pages/About'
import ServicesSection from '../Pages/OurServices.jsx';
import OurProducts from '../Pages/OurProducts.jsx';
import Timer from '../utils/Timer.jsx';
import OurClients from '../Pages/OurClients.jsx';
import Footer from '../Pages/Footer.jsx';
import api from "../utils/api.js";
import { Element } from 'react-scroll';

const Home = () => {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const defaultContent = {
    subtitle: "Helping Business",
    title: "Through Technology",
    description:
      "We empower businesses with innovative digital solutions that help them grow, scale, and succeed.",
    buttonText: "Read More",
    buttonLink: "#",
    heroImage: brain,
  };

  const [content, setContent] = useState(defaultContent);
  const [HeroSrc, setHeroSrc] = useState(null);
  const [loading, setLoading] = useState(true); // ✅ starts as true

  useEffect(() => {
  const fetchContent = async () => {
    try {
      const res = await api.get("/home");    
      setContent(res.data);
      if (res.data.heroImage) {
        const img = new Image();
        img.src = `http://127.0.0.1:5000${res.data.heroImage}`;
        img.onload = () => {
          setHeroSrc(img.src);
          setLoading(false); 
        };
      } else {
        //setHeroSrc(brain);
        setLoading(false);
      }
    } catch (err) {
      console.error("API failed, using default content:", err);
      setContent(defaultContent);
      setHeroSrc(brain);
      setLoading(false);
    }
  };

  fetchContent();
}, []);

  return (
    <>
      {loading ? (
        <div className="flex items-center justify-center bg-gradient-to-br from-[#171a88] to-[#0f1018] h-screen ">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#00caff]"></div>
        </div>
      ) : (
        <>
          <Element name="home" className="lg:h-screen overflow-hidden pb-15 relative bg-gradient-to-br from-[#171a88] to-[#0f1018] ">
            <div className="absolute inset-0 z-0">
              <ParticlesBackground />
            </div>
            <GlowingDots />
            <div className="relative z-10">
              {/* Navbar */}
              <div className='flex flex-row justify-between mt-3'>
                <img className='lg:w-60 w-40 md:w-48 ml-2 lg:ml-30 lg:mt-5 cursor-pointer' src={logo} />
                <div className='flex flex-row items-center gap-5 mr-5 lg:mr-30'>
                  <SearchOffcanvas open={open} setOpen={setOpen} />
                  {!open && <MenuToggler menuOpen={menuOpen} setMenuOpen={setMenuOpen} />}
                </div>
              </div>

              {/* Hero Section */}
              <div className='flex flex-row'>
                <div className='flex flex-col ml-3 mt-15 lg:ml-28 lg:mt-45'>
                  <h4 className="text-white text-[1rem] lg:text-[22px] lg:mb-[8px]">{content.subtitle}</h4>
                  <h1 className="lg:text-5xl my-2 text-2xl text-[#00caff] font-bold">{content.title}</h1>
                  <div className="mb-[15px] text-white text-sm lg:text-lg">{content.description}</div>
                  <button
                    onClick={() => navigate(content.buttonLink)}
                    className="text-white w-30 h-10 text-center lg:w-[180px] lg:h-[45px] rounded-full bg-[#00caff]"
                  >
                    {content.buttonText}
                  </button>
                </div>
                <img className='hidden md:block lg:w-135 lg:mr-[100px] lg:mb-[100px]' src={HeroSrc} alt="Hero" />
              </div>
            </div>
          </Element>

        <Element name="about">
            <About />
          </Element>
          <Element name='services'>
            <ServicesSection />
          </Element>
          <Element name='products'>
            <Timer />
            <OurProducts />
          </Element>
          <Element name='clients'>
            <OurClients />
          </Element>
          <Footer />
        </>
      )}
    </>
  )
}

export default Home
