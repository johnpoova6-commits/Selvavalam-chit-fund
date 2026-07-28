import {
  ShieldCheck,
  Rocket,
  ArrowRight,
  UserCog,
  BadgePercent,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
function Benefit() {
  const benefitdata = [
    {
      id: 1,
      title: " Prompt & Fastest Disbursal ",
      description:
        "Get quick and hassle-free fund disbursal with a simple and transparent process you need it. ",
      icon: ShieldCheck,
      iconColor: "#0D8BFF",
      iconBg: "#EAF4FF",
    },
    {
      id: 2,
      title: "Choose a Group that Suits You",
      description:
        "Select from a variety of chit plans designed to match your financial goals and monthly budget. ",
      icon: Rocket,
      iconColor: "#FF4D4F",
      iconBg: "#FDECEC",
    },
    {
      id: 3,
      title: "Maximum Value with 5% Commission",
      description:
        "Benefit from one of the lowest commission rates, helping you maximize your savings and returns. ",
      icon: BadgePercent,
      iconColor: "#10B981",
      iconBg: "#EAF9F1",
    },
    {
      id: 4,
      title: "Maximum of 30% Ceiling in Groups  ",
      description:
        "Our group ceiling is limited to 30%, ensuring fair participation and better value for every member. ",
      icon: UserCog,
      iconColor: "#8B5CF6",
      iconBg: "#F3ECFF",
    },
  ];

  const navigate=useNavigate();

  return (
    <div>
      <section className="benefit">
        <div className="benefit-container">
          <div className="benefit-header">
            <h2 className="benefit-title">
              Our<span className="benefit-span"> Benefit</span>
            </h2>
          </div>

          <div className="benefit-grid">
            {benefitdata.map((item) => {
              const Icon = item.icon;

              return (
                <div className="benefit-card" key={item.id}>
                  <div
                    className="benefit-iconbox"
                    style={{
                      backgroundColor: item.iconBg,
                    }}
                  >
                    <Icon size={30} strokeWidth={2} color={item.iconColor} />
                  </div>

                  <h3 className="benefit-cardtitle">{item.title}</h3>

                  <p className="benefit-cardtext">{item.description}</p>

                  <a
                    href="#"
                    className="benefit-link"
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
    </div>
  );
}
export default Benefit;
