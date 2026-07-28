import { Link, useNavigate } from 'react-router-dom';
import {
   Award, Users,  Shield, Trophy,
  Calendar, CheckCircle, Star, ChevronRight, 
} from 'lucide-react';
import img00005 from '../Asset/Ourteam/new/05_transparent.png';
import img08 from '../Asset/Ourteam/new/08_transparent.png';
import img03 from '../Asset/Ourteam/new/03_transparent.png';
import img02 from '../Asset/Ourteam/new/02_transparent.png';
import img04 from '../Asset/Ourteam/new/04_transparent.png';
import img06 from '../Asset/Ourteam/new/06_transparent.png';
import img11 from '../Asset/Ourteam/new/11_transparent.png';
import img14 from '../Asset/Ourteam/new/14_transparent.png';
import img07 from '../Asset/Ourteam/new/07_transparent.png';
import img13 from '../Asset/Ourteam/new/new0013.png';
import img16 from '../Asset/Ourteam/new/new0016.png';
import img10 from '../Asset/Ourteam/new/10_transparent.png';
import img15 from '../Asset/Ourteam/new/new0015.png';
import img01 from '../Asset/Ourteam/new/01_transparent.png';
import img17 from '../Asset/Ourteam/new/new0017.png';
import img18 from '../Asset/Ourteam/new/18_transparent.png';
import img19 from '../Asset/Ourteam/new/19_transparent.png';
import img09 from '../Asset/Ourteam/new/09_transparent.png';
import img12 from '../Asset/Ourteam/new/12_transparent.png';
import img1 from '../Asset/Ourteam/new/new0000.png';
// import Seo from '../components/Seo';
import aboutimage from '../Asset/aboutimage/familyabout1.png'
const About = () => {

  const navigateplan = useNavigate();
  const handleExplore = () => {
    navigateplan('/plans');
  };
  const milestones = [
    { year: '1', title: 'Foundation', desc: 'Selvavalam Chit Funds established in gobi' },
    { year: '2', title: '1000 Members', desc: 'Reached our first 1000 member milestone' },
    { year: '3', title: '₹Multi Collections', desc: 'Achieved multi collections completed' },
    { year: '4', title: 'Digital Launch', desc: 'Introduced online auction ' },
    { year: '5', title: '500 Members', desc: 'Crossed 500 active members' },
    { year: '6', title: 'Multi-City', desc: 'Growing Together Across' },

  ];

const schemes = [
  {
    title: "Home",
    desc: "Build your dream home with flexible savings support.",
    icon: "🏠",
  },
  {
    title: "Education",
    desc: "Secure your child’s education future.",
    icon: "🎓",
  },
  {
    title: "Business",
    desc: "Grow or start your business easily.",
    icon: "💼",
  },
  {
    title: "Wedding",
    desc: "Plan a beautiful and stress-free wedding.",
    icon: "💍",
  },
  {
    title: "Vehicle",
    desc: "Buy bike or car with financial support.",
    icon: "🚗",
  },
  {
    title: "Urgent Funds",
    desc: "Quick help for medical or emergency needs.",
    icon: "⚡",
  },
];


const team = [
  {
    name: 'Balakrishnan',
    desc: 'Winner Constructions',
    image: img1,
  },
  {
    name: 'Subramani',
    role: 'Operations Director',
    desc: 'PREMIER HITECH BUILD SOLUTIONS',
    image: img00005,
  },
  {
    name: 'Prakash',
    role: 'Founder & Managing Director',
    desc: 'SRI MITHRA MAHAL',
    image: img08,
  },
  {
    name: 'Saravana Kumar',
    role: 'Customer Relations Head',
    desc: 'VAIKAI BLUE METALS',
    image: img03,
  },
  {
    name: 'Diwakaran',
    role: 'Finance Controller',
    desc: 'Akilan Associates',
    image: img02,
  },
  {
    name: 'Thirunavakarasu',
    role: 'Founder & Managing Director',
    desc: 'Gobi Diabetes Centre & Hospital',
    image: img04,
  },
  {
    name: 'Sasireka Sathyaseelan',
    role: 'Finance Controller',
    desc: 'VAIKAI BLUE METALS',
    image: img06,
  },
  {
    name: 'Ravichandran',
    role: 'Customer Relations Head',
    desc: 'AMIRTHAM SUGARS',
    image: img11,
  },
  {
    name: 'Selvakumar',
    role: 'Finance Controller',
    desc: 'NIVESH TRADERS',
    image: img14,
  },
  {
    name: 'Suresh',
    role: 'Customer Relations Head',
    desc: 'SURESH TRADERS',
    image: img07,
  },
  {
    name: 'Sathishkumar',
    role: 'Operations Director',
    desc: 'INSURANCE & FINANCIAL ADVISOR, SHREE YATHUVEL ASSOCIATES',
    image: img13,
  },
  {
    name: 'Sathishkumar',
    role: 'Founder & Managing Director',
    desc: 'GANGAI BOREWELLS',
    image: img16,
  },
  {
    name: 'Ravi Sakthivel',
    role: 'Finance Controller',
    desc: 'PREMIER GLASS HOUSE',
    image: img10,
  },
  {
    name: 'Janakarathinam',
    role: 'Customer Relations Head',
    desc: 'QONO TECHNOLOGIES PVT LTD',
    image: img15,
  },
  {
    name: 'Balakumarasenthil',
    role: 'Operations Director',
    desc: 'BEST MOBILES',
    image: img01,
  },
  {
    name: 'Nithya Prakash',
    role: 'Operations Director',
    desc: 'AGN CONSTRUCTION',
    image: img17,
  },
  {
    name: 'Saravanan',
    role: 'Finance Controller',
    desc: 'SREE SARAVANAA STEELS',
    image: img18,
  },
  {
    name: 'Devanand',
    role: 'Customer Relations Head',
    desc: 'SRI MARUTHI BHARATGAS AGENCY',
    image: img19,
  },
  {
    name: 'Revanth',
    role: 'Operations Director',
    desc: 'GB Hallow Blocks & Dhiya Pavers',
    image: img09,
  },
  {
    name: 'Ragupathy',
    role: 'Founder & Managing Director',
    desc: 'ARCHITECT, U4 ARCHITECTURE & INTERIORS',
    image: img12,
  },
];

  const trustPoints = [
    { icon: Shield, title: 'Transparency', desc: 'All auctions and transactions are conducted openly with full visibility to all members' },
    { icon: Users, title: 'Customer Commitment', desc: 'Dedicated support team ensuring quick resolution of queries and issues' },
    { icon: Award, title: 'Regulatory Compliance', desc: 'Fully registered and compliant with all government regulations' },
    { icon: CheckCircle, title: 'Secure Operations', desc: 'Robust security measures protecting your investments' },
  ];

  return (
    <div className="about-page">
      {/* <Seo
        title="About Us"
        description="Learn about Selvavalam Chit Funds, our mission, values, leadership, and commitment to transparent savings and member trust."
        keywords="about selvavalam chit funds, chit fund company, trusted savings partner"
      /> */}
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <h2>About <span className="highlight">Selvavalam Chit Funds</span></h2>
            <p>Your trusted partner in financial growth </p>
          </div>
        </div>
      </section>

      {/* Company Overview Section */}
      <section className="section company-overview">
        <div className="container">
          <div className="overview-grid">
            <div className="overview-content">
              <span className="section-label">Our Company</span>
              <h2>Building <span className="highlight">Financial Security</span> For Families</h2>
              <p className="lead-text">
               We are committed to helping individuals and families achieve their financial goals through reliable, transparent,
                and well-managed chit fund services. With trust, integrity, and customer satisfaction at the heart of everything
                we do, we provide safe and flexible financial solutions for every stage of life.
              </p>
              <p>
                Our mission is simple: provide a safe, transparent, and reliable platform for savings and financial assistance.
                We believe that every family deserves access to secure savings schemes and quick financial support when needed.
              </p>
              <div className="overview-highlights">
                <div className="highlight-item">
                  <Calendar size={24} />
                  <div>
                   
                    <span className="abouthighlight-text">Transparent</span>
                  </div>
                </div>
                <div className="highlight-item">
                  <Users size={24} />
                  <div>
                    
                    <span className="abouthighlight-text">Fast & Secure</span>
                  </div>
                </div>
                <div className="highlight-item">
                  <Trophy size={24} />
                  <div>
                  
                    <span className="abouthighlight-text">Trust &fast</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="overview-image">
          <img
                 src={aboutimage}


                alt="Indian family"
/>
              <div className="overview-badge">
                <Star size={20} />
                <span>Trusted by 500+ Members</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey Section */}
      <section className="section our-journey">
        <div className="container">
          <div className="section-title">
            <h2>Our <span className="highlight">Journey</span></h2>
            <p>From humble beginnings to becoming a trusted financial partner</p>
          </div>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-marker">
                  <span>{milestone.year}</span>
                </div>
                <div className="timeline-content">
                  <h4>{milestone.title}</h4>
                  <p>{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* chitfund uses */}
       <section className="chitfund-scheme">
      <div className="chitfund-container">
        <h2 className="chitfund-title">
          Chit Fund <span>Scheme</span>
        </h2>

        <p className="chitfund-subtitle">
          Choose your financial goal and start saving smartly
        </p>

        <div className="chitfund-grid">
          {schemes.map((item, index) => (
            <div className="chitfund-card" key={index}>
              <div className="chitfund-icon">{item.icon}</div>
              <h3 className="chitfund-card-title">{item.title}</h3>
              <p className="chitfund-card-desc">{item.desc}</p>
              <button className="chitfund-btn" onClick={handleExplore}>Explore</button>
            </div>
          ))}
        </div>
      </div>
    </section>

      {/* Leadership Team Section */}
      <section className="section leadership">
        <div className="container">
          <div className="section-title">
            <h2>Our <span className="highlight">Leadership Team</span></h2>
            <p>Meet the experienced professionals driving our mission forward</p>
          </div>

          {/* <div className="founder-message">
            <div className="founder-image">
              <img
                src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=500"
                alt="Founder"
              />
            </div>
            <div className="founder-content">
              <Quote size={40} className="quote-icon" />
              <blockquote>
                "When I started selvavalam Chit Funds, I had one vision - to create a financial platform
                that truly serves the people. Today, seeing thousands of families benefit from our services
                fills me with pride. Our commitment to transparency and member satisfaction remains unwavering."
              </blockquote>
              <div className="founder-info">
                <span className="founder-name">K. Rajendran</span>
                <span className="founder-role">Founder & Managing Director</span>
              </div>
            </div>
          </div> */}

          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-info">
                  <h4>{member.name}</h4>
                  {/* <span className="team-role">{member.role}</span> */}
                  {/* <p>{member.desc}</p> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Trust Us Section */}
      <section className="section why-trust">
        <div className="container">
          <div className="section-title">
            <h2>Why <span className="highlight">Trust Us</span></h2>
            <p>Our commitment to your financial security</p>
          </div>
          <div className="trust-grid">
            {trustPoints.map((point, index) => (
              <div key={index} className="trust-card">
                <div className="trust-icon">
                  <point.icon size={28} />
                </div>
                <h4>{point.title}</h4>
                <p>{point.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section about-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Join Our Growing <span className="highlight">Family</span></h2>
            <p>Start your savings journey with ABC Chit Funds today and secure your financial future.</p>
            <div className="cta-buttons">
              <Link to="/plans" className="btn btn-primary">
                View Chit Plans <ChevronRight size={20} />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
