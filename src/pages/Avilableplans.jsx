import { ArrowRight, CalendarRange, ShieldCheck, Users, WalletCards } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Avilableplans() {
  const plan = [
    {
      id: 1,
      category: "Smart Savings Plan",
      badgeColor: "#ff8a00",
      imageBg: "#EEFDF5",
      image:
        "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600",
      title: "₹1,00,000 ",
      amount: "1,00,000",
      members: "25",
      month: "25 mon",
      monthlyContribution: "₹4,000 / month",
      pricestep: "plan1",
    },

    {
      id: 2,
      category: "Growth Plan",
      badgeColor: "#ef4444",
      imageBg: "#FFF7F7",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=600",
      title: "₹2,00,000 ",
      amount: "₹2,00,000",
      members: "25",
      month: "25 mon",
      monthlyContribution: "₹8,000 / month",
      pricestep: "plan2",
    },

    {
      id: 3,
      category: "Prosper Plan",
      badgeColor: "#2563eb",
      imageBg: "#F4F9FF",
      image:
        "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=600",
      title: "₹3,00,000 ",

      amount: "₹3,00,000",
      members: "25",
      month: "25 mon",
      monthlyContribution: "₹12,000 / month",
      pricestep: "plan3",
    },

    {
      id: 4,
      category: "Wealth Plan",
      badgeColor: "#22c55e",
      imageBg: "#F6FFF8",
      image:
        "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=600",
      title: "₹5,00,000 ",
      amount: "₹5,00,000",
      members: "25",
      month: "25 mon",
      monthlyContribution: "₹20,000 / month",
      pricestep: "plan4",
    },
    {
      id: 5,
      category: "Prosperity Plan",
      badgeColor: "#00E0BA",
      imageBg: "#F6FFF8",
      image:
        "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600",
      title: "₹10,00,000 ",
      amount: "₹10,00,000",
      members: "25",
      month: "25 mon",
      monthlyContribution: "₹40,000 / month",
      pricestep: "plan5",
    },
    {
      id: 6,
      category: "Legacy Plan",
      badgeColor: "#FF7873",
      imageBg: "#F6FFF8",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80",
      title: "₹25,00,000 ",
      amount: "₹25,00,000",
      members: "25",
      month: "25 mon",
      monthlyContribution: "₹1,00,000 / month",
      pricestep: "plan6",
    },
      {
      id: 7,
      category: "Elite Plan",
      badgeColor: "#FF97D0",
      imageBg: "#F6FFF8",
      image:
        "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&auto=format&fit=crop&q=80",
      title: "₹50,00,000 ",
      amount: "₹50,00,000",
      members: "25",
      month: "25 mon",
      monthlyContribution: "₹2,00,000 / month",
      pricestep: "plan6",
    },
      {
      id: 8,
      category: "Prestige Plan",
      badgeColor: "#22c55e",
      imageBg: "#F6FFF8",
      image:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=600&auto=format&fit=crop&q=80",
      title: "₹1,000,0000 ",
      amount: "₹1,000,0000",
      members: "25",
      month: "25 mon",
      monthlyContribution: "₹4,00,000 / month",
      pricestep: "plan6",
    },
  ];

  const navigate = useNavigate();
  const navigateplan = () => {
    return navigate("/plans");
  };

  return (
    <div>
      <section className="avilableplans">
        <div className="avilableplans-container">
          <div className="avilableplans-header">
            <span className="avilableplans-subtitle">Avilable Chitplans</span>

            <h2 className="avilableplans-title">
              Explore Our <span className="avilableplan-span">Chit Plans</span>
            </h2>

            <p className="avilableplans-description">
              Explore affordable chit plans with flexible monthly contributions
              <br></br>
              Build your savings .
            </p>
          </div>

          <div className="avilableplans-grid">
            {plan.map((planchit) => (
              <div className="avilableplans-card" key={planchit.id}>
                <div
                  className="avilableplans-badge"
                  style={{
                    background: planchit.badgeColor,
                  }}
                >
                  {planchit.category}
                </div>

                <div className="avilableplans-image">
                  <img src={planchit.image} alt={planchit.title} />
                </div>

                <div className="avilableplans-content">
                  <h3 className="avilableplans-course-title">
                    {planchit.title}
                  </h3>

                  <div className="avilableplans-details">
                    <div className="avilableplans-detail">
                      <WalletCards  size={25} className="avilableplans-icon" />

                      <span>{planchit.amount}</span>
                    </div>

                    <div className="avilableplans-detail">
                      <Users size={18} className="avilableplans-icon" />

                      <span>{planchit.members}</span>
                    </div>

                    <div className="avilableplans-detail">
                      <CalendarRange size={18} className="avilableplans-icon" />

                      <span>{planchit.month}</span>
                    </div>

                    <div className="avilableplans-detail avilableplans-detail--full">
                      <ShieldCheck size={18} className="avilableplans-icon" />
                      <span>{planchit.monthlyContribution}</span>
                    </div>
                  </div>
                    
                  <div className="avilableplans-footer">
                    {/* <div className="avilableplans-price">
                      <ShieldCheck size={18} className="secondavilableplans-icon" />
                      
                    </div> */}

                    <button
                      className="avilableplans-btn"
                      onClick={() => navigate(`/plan-details/${planchit.id}`)}
                    >
                      View Details
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="avilableplans-viewall">
            <button className="avilableplans-view-btn" onClick={navigateplan}>
              View all chit plans
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
export default Avilableplans;
