import {
  CreditCard,
  DollarSign,
  TrendingUp,
  User,
  UserCheck,
} from "lucide-react";

function Howitwork() {
  const steps = [
    {
      icon: UserCheck,
      title: "Register",
      desc: "Create your account with basic KYC",
    },
    {
      icon: User,
      title: "Join Group",
      desc: "Select your preferred chit group",
    },
    {
      icon: CreditCard,
      title: "Monthly Payment",
      desc: "Pay your monthly installment",
    },
    {
      icon: TrendingUp,
      title: "Auction",
      desc: "Participate in monthly auctions",
    },
    {
      icon: DollarSign,
      title: "Get Benefit",
      desc: "Receive your chit amount",
    },
  ];

  return (
    <section className="Howitwork-section">
      <div className="Howitwork-container">
        <div className="Howitwork-title">
          <h2 className="Howitwork-heading">
            How <span className="Howitwork-highlight">Chit Fund Works</span>
          </h2>

          <p className="Howitwork-subtitle">
            Simple process to start your savings journey
          </p>
        </div>

        <div className="Howitwork-steps">
          {steps.map((step, index) => (
            <div className="Howitwork-card" key={index}>
              <div className="Howitwork-icon">
                <step.icon size={30} strokeWidth={2.2} />
              </div>

              <span className="Howitwork-step">Step {index + 1}</span>

              <h3 className="Howitwork-card-title">{step.title}</h3>

              <p className="Howitwork-card-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Howitwork;
