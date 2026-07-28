import { Link } from "react-router-dom";
// import Seo from "../components/Seo";
import {
  Target,
  Eye,
  Heart,
  Shield,
  Users,
  TrendingUp,
  Globe,
  ChevronRight,
  Award,
  Lightbulb,
  Zap,
  CheckCircle,
} from "lucide-react";


const Mission = () => {
  const coreValues = [
    {
      icon: Shield,
      title: "Integrity",
      desc: "We conduct all our operations with utmost honesty and ethical practices, ensuring complete trust from our members.",
    },
    {
      icon: Eye,
      title: "Transparency",
      desc: "Every transaction, auction, and process is fully visible to all members, fostering trust and confidence.",
    },
    {
      icon: Heart,
      title: "Customer Focus",
      desc: "Our members are at the heart of everything we do. Their financial well-being is our primary goal.",
    },
    {
      icon: Users,
      title: "Community",
      desc: "We believe in building strong communities through collective savings and mutual support.",
    },
  ];

  const futureGoals = [
    {
      icon: Globe,
      title: "Expansion Plans",
      desc: "Growing our presence to serve members across more cities in Tamil Nadu and beyond",
    },
    {
      icon: Lightbulb,
      title: "Digital Transformation",
      desc: "Implementing advanced technology for seamless online auctions, payments, and member management",
    },
    {
      icon: Zap,
      title: "Service Improvements",
      desc: "Continuously enhancing our services with better processes and faster support",
    },
    {
      icon: TrendingUp,
      title: "Financial Inclusion",
      desc: "Reaching more underserved communities with accessible savings schemes",
    },
  ];

  const commitments = [
    "Providing safe and secure savings platform",
    "Ensuring transparent auction processes",
    "Delivering quick and fair disbursements",
    "Maintaining regulatory compliance at all times",
    "Building long-term relationships with members",
    "Supporting members financial growth journey",
  ];

  return (
    <div className="mission-page">
      {/* <Seo
        title="Mission & Vision"
        description="See our mission, values, and vision for building a transparent and trusted chit fund community."
        keywords="mission and vision, chit fund values, trusted savings community"
      /> */}
      {/* Hero Section */}
      <section className="mission-hero">
        <div className="container">
          <div className="mission-hero-content">
            <h2>
              Mission & <span className="highlight">Vision</span>
            </h2>
            <p>Guided by strong values, committed to your financial success</p>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="section mission-section">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-content">
              <span className="section-label">Our Mission</span>
              <h2>
                Empowering <span className="highlight">Financial Dreams</span>
              </h2>
              <p className="mission-statement">
                "To provide a secure, transparent, and accessible savings
                platform that empowers individuals and families to achieve their
                financial goals through trusted chit fund services."
              </p>
              <p>
                Our mission is rooted in the belief that every individual
                deserves access to reliable financial services. We are committed
                to creating a platform where members can save systematically and
                access funds when they need them most.
              </p>
              <div className="commitments">
                <h4>Our Commitments</h4>
                <ul>
                  {commitments.map((item, index) => (
                    <li key={index}>
                      <CheckCircle size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mission-visual">
              <div className="mission-card">
                <Target size={48} />
                <h3>Our Purpose</h3>
                <p>Financial empowerment through trusted savings</p>
              </div>
              <div className="mission-stats">
                <div className="stat-box">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Lives Impacted</span>
                </div>
                <div className="stat-box">
                  <span className="stat-number">Multi+</span>
                  <span className="stat-label">Funds Managed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Vision Section */}
      <section className="section vision-section">
        <div className="container">
          <div className="vision-header">
            <span className="section-label">Our Vision</span>
            <h2>
              Building a <span className="highlight">Financially Strong</span>{" "}
              Community
            </h2>
            <p>
              To become the most trusted and preferred chit fund company in
              South India, known for our integrity, transparency, and
              member-centric approach.
            </p>
          </div>

          <div className="vision-grid">
            <div className="vision-card">
              <div className="vision-icon">
                <TrendingUp size={32} />
              </div>
              <h4>Financial Growth</h4>
              <p>
                Enabling every member to achieve sustainable financial growth
                and security for their families.
              </p>
            </div>
            <div className="vision-card">
              <div className="vision-icon">
                <Users size={32} />
              </div>
              <h4>Community Impact</h4>
              <p>
                Creating positive economic impact in communities through
                collective savings and mutual support.
              </p>
            </div>
            <div className="vision-card">
              <div className="vision-icon">
                <Globe size={32} />
              </div>
              <h4>Regional Leadership</h4>
              <p>
                Expanding our reach to serve more regions while maintaining our
                core values and quality.
              </p>
            </div>
            <div className="vision-card">
              <div className="vision-icon">
                <Award size={32} />
              </div>
              <h4>Industry Standard</h4>
              <p>
                Setting the benchmark for transparency and trust in the chit
                fund industry.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="section values-section">
        <div className="container">
          <div className="section-title">
            <h2>
              Our Core <span className="highlight">Values</span>
            </h2>
            <p>The principles that guide everything we do</p>
          </div>

          <div className="values-grid">
            {coreValues.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">
                  <value.icon size={32} />
                </div>
                <h3>{value.title}</h3>
                <p>{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Goals Section */}
      <section className="section goals-section">
        <div className="container">
          <div className="section-title">
            <h2>
              Future <span className="highlight">Goals</span>
            </h2>
            <p>Our roadmap for continuous improvement and growth</p>
          </div>

          <div className="goals-timeline">
            {futureGoals.map((goal, index) => (
              <div key={index} className="goal-item">
                <div className="goal-number">{index + 1}</div>
                <div className="goal-content">
                  <div className="goal-icon">
                    <goal.icon size={28} />
                  </div>
                  <div className="goal-info">
                    <h4>{goal.title}</h4>
                    <p>{goal.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="goals-cta">
            <div className="cta-box">
              <h3>Be Part of Our Journey</h3>
              <p>Join us in building a financially empowered community</p>
              <Link to="/plans" className="btn btn-primary">
                Explore Plans <ChevronRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* forum section */}
    </div>
  );
};

export default Mission;
