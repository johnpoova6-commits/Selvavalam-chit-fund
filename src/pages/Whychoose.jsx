import { ShieldCheck, Rocket, Users, Headset, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const whyChooseUsData = [
  {
    id: 1,
    title: "Government Registered Company ",
    description:
      " A legally registered company committed to safe, reliable, and compliant financial services. ",
    icon: ShieldCheck,
    iconColor: "#0D8BFF",
    iconBg: "#EAF4FF",
  },
  {
    id: 2,
    title: "Transparent Auction Process ",
    description:
      "Fair and transparent auction procedures ensure equal opportunities for every member. ",
    icon: Rocket,
    iconColor: "#FF4D4F",
    iconBg: "#FDECEC",
  },
  {
    id: 3,
    title: "Secure Your Financial Future ",
    description:
      "Your savings are protected through secure and trusted financial practices. ",
    icon: Users,
    iconColor: "#10B981",
    iconBg: "#EAF9F1",
  },
  {
    id: 4,
    title: "Responsible Fund Management",
    description:
      "Managed by an experienced team dedicated to integrity, transparency, and customer satisfaction. ",
    icon: Headset,
    iconColor: "#8B5CF6",
    iconBg: "#F3ECFF",
  },
];

const WhyChooseUs = () => {
  const navigate=useNavigate();
  return (
    <section className="whychooseus-section">
      <div className="whychooseus-container">
        <div className="whychooseus-header">
          <h2 className="whychooseus-title">
            Why <span className="spanchooseus">Choose Us</span>
          </h2>
        </div>

        <div className="whychooseus-grid">
          {whyChooseUsData.map((item) => {
            const Icon = item.icon;

            return (
              <div className="whychooseus-card" key={item.id}>
                <div
                  className="whychooseus-iconbox"
                  style={{
                    backgroundColor: item.iconBg,
                  }}
                >
                  <Icon size={30} strokeWidth={2} color={item.iconColor} />
                </div>

                <h3 className="whychooseus-cardtitle">{item.title}</h3>

                <p className="whychooseus-cardtext">{item.description}</p>

                                <a
                    href="#"
                    className="whychooseus-link"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate("/mission");
                    }}
                  >
                    Learn More
                    <ArrowRight size={18} strokeWidth={2} />
                  </a>
                                </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
