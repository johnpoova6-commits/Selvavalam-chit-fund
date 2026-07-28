import { useMemo, useState, useRef } from "react";
import {
  ChevronRight,
  Calculator,
  TrendingUp,
  Users,
  FileText,
  Award,
  Zap,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
// import Seo from "../components/Seo";

const Plans = () => {
  const navigate = useNavigate();

  const [activeModal, setActiveModal] = useState(null);

  const [savingGoal, setSavingGoal] = useState({
    target: "",
    months: "",
    result: "",
  });

  const [eligibility, setEligibility] = useState({
    income: "",
    emi: "",
    result: "",
  });

  const [budget, setBudget] = useState({
    income: "",
    rent: "",
    food: "",
    transport: "",
    other: "",
    result: "",
  });

  const [goal, setGoal] = useState({
    monthlySaving: "",
    targetAmount: "",
    result: "",
  });

  const [contribution, setContribution] = useState({
    chitValue: "",
    members: "",
    result: "",
  });

  const [auction, setAuction] = useState({
    chitValue: "",
    discount: "",
    result: "",
  });

  const [dividend, setDividend] = useState({
    discount: "",
    members: "",
    result: "",
  });

  const calculateSavingGoal = () => {
    const result = Number(savingGoal.target) / Number(savingGoal.months);

    setSavingGoal({
      ...savingGoal,
      result: `₹${result.toLocaleString()} / Month`,
    });
  };

  const calculateEligibility = () => {
    const eligible =
      (Number(eligibility.income) - Number(eligibility.emi)) * 20;

    setEligibility({
      ...eligibility,
      result: `Eligible Chit Value: ₹${eligible.toLocaleString()}`,
    });
  };

  const calculateBudget = () => {
    const expenses =
      Number(budget.rent) +
      Number(budget.food) +
      Number(budget.transport) +
      Number(budget.other);

    const savings = Number(budget.income) - expenses;

    setBudget({
      ...budget,
      result: `Monthly Savings: ₹${savings.toLocaleString()}`,
    });
  };

  const calculateGoal = () => {
    const months = Number(goal.targetAmount) / Number(goal.monthlySaving);

    setGoal({
      ...goal,
      result: `${months.toFixed(1)} Months Required`,
    });
  };

  const calculateContribution = () => {
    const amount =
      Number(contribution.chitValue) / Number(contribution.members);

    setContribution({
      ...contribution,
      result: `₹${amount.toLocaleString()} / Month`,
    });
  };

  const calculateAuction = () => {
    const prize = Number(auction.chitValue) - Number(auction.discount);

    setAuction({
      ...auction,
      result: `Prize Amount: ₹${prize.toLocaleString()}`,
    });
  };

  const calculateDividend = () => {
    const dividendValue = Number(dividend.discount) / Number(dividend.members);

    setDividend({
      ...dividend,
      result: `Dividend Per Member: ₹${dividendValue.toLocaleString()}`,
    });
  };
  // ----end----------//

  // ---------------worflowsteps------------/
  const workflowSteps = [
    {
      id: 1,
      icon: "fas fa-user-plus",
      title: "Join Plan",
      desc: "25 members join the chit fund plan.",
    },
    {
      id: 2,
      icon: "fas fa-money-check-alt",
      title: "Monthly Payment",
      desc: "Each member pays the monthly installment.",
    },
    {
      id: 3,
      icon: "fas fa-users",
      title: "Pool Collection",
      desc: "Monthly contributions are collected together.",
    },
    {
      id: 4,
      icon: "fas fa-gavel",
      title: "Monthly Auction",
      desc: "Members participate in the monthly auction.",
    },
    {
      id: 5,
      icon: "fas fa-trophy",
      title: "Winner Gets Amount",
      desc: "Winning member receives the chit amount.",
    },
    {
      id: 6,
      icon: "fas fa-percentage",
      title: "Discount & Dividend",
      desc: "Discount amount is shared among members.",
    },
    {
      id: 7,
      icon: "fas fa-sync-alt",
      title: "Continue Payment",
      desc: "All members continue monthly contributions.",
    },
    {
      id: 8,
      icon: "fas fa-flag-checkered",
      title: "Plan Completed",
      desc: "Cycle continues until all members benefit.",
    },
  ];

  const plans = [
    {
      id: 1,
      name: "₹1 Lakh Plan",
      amount: 100000,
      monthly: "4,000",
      duration: "25 Months",
      members: 25,
      bonus: "Low entry, easy savings",
      eligibility: "Full KYC Required",
      features: [
        "Easy monthly payments",
        "Quick auction eligibility",
        "Basic member benefits",
        "Support assistance",
      ],
    },
    {
      id: 2,
      name: "₹2 Lakh Plan",
      amount: 200000,
      monthly: "8,000",
      duration: "25 Months",
      members: 25,
      bonus: "Medium savings benefit",
      eligibility: "Full KYC Required",
      features: [
        "Higher savings potential",
        "Priority auction slot",
        "Premium member benefits",
        "Dedicated support",
      ],
    },
    {
      id: 3,
      name: "₹3 Lakh Plan",
      amount: 300000,
      monthly: "12,000",
      duration: "25 Months",
      members: 25,
      bonus: "Higher auction chance",
      eligibility: "Full KYC Required",
      features: [
        "High savings potential",
        "Priority member status",
        "Exclusive auctions",
        "Personal manager",
      ],
    },
    {
      id: 4,
      name: "₹5 Lakh Plan",
      amount: 500000,
      monthly: "20,000",
      duration: "25 Months",
      members: 25,
      bonus: "Premium member benefits",
      eligibility: "Full KYC Required",
      features: [
        "Premium savings",
        "VIP auction access",
        "Exclusive benefits",
        "Concierge support",
      ],
    },
    {
      id: 5,
      name: "₹10 Lakh Plan",
      amount: 1000000,
      monthly: "40,000",
      duration: "25 Months",
      members: 25,
      bonus: "Premium member benefits",
      eligibility: "Full KYC Required",
      features: [
        "Premium savings",
        "VIP auction access",
        "Exclusive benefits",
        "Concierge support",
      ],
    },
    {
      id: 6,
      name: "₹25 Lakh Plan",
      amount: 2500000,
      monthly: "1,00000",
      duration: "25 Months",
      members: 25,
      bonus: "Premium member benefits",
      eligibility: "Full KYC Required",
      features: [
        "Premium savings",
        "VIP auction access",
        "Exclusive benefits",
        "Concierge support",
      ],
    },
     {
      id: 7,
      name: "₹50 Lakh Plan",
      amount: 5000000,
      monthly: "2,00000",
      duration: "25 Months",
      members: 25,
      bonus: "Premium member benefits",
      eligibility: "Full KYC Required",
      features: [
        "Premium savings",
        "VIP auction access",
        "Exclusive benefits",
        "Concierge support",
      ],
    },
     {
      id: 8,
      name: "₹1 crore Plan",
      amount: 10000000,
      monthly: "4,00000",
      duration: "25 Months",
      members: 25,
      bonus: "Premium member benefits",
      eligibility: "Full KYC Required",
      features: [
        "Premium savings",
        "VIP auction access",
        "Exclusive benefits",
        "Concierge support",
      ],
    },
  ];

  const handleApplyNow = (plan) => {
    navigate(`/plan-details/${plan.id}`);
  };
  const MEMBERS = 25;
  const COMMISSION = 5;

  const [calculatorData, setCalculatorData] = useState({
    planAmount: 100000,
    duration: 25,
  });

  const emiResult = useMemo(() => {
    const chitValue = calculatorData.planAmount;

    const monthly = chitValue / MEMBERS;

    const totalContribution = monthly * MEMBERS;

    const foremanCommission = chitValue * (COMMISSION / 100);

    return {
      monthly,
      totalContribution,
      foremanCommission,
    };
  }, [calculatorData]);

  // Flying money effect: create small money elements that animate upwards
  const moneyRef = useRef(null);

  const spawnMoney = (clientX, clientY, count = 12) => {
    const container = moneyRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();

    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "money";
      el.innerText = "₹";

      const offsetX = Math.random() * 60 - 30;
      const left = clientX - rect.left + offsetX;
      const top = clientY - rect.top + (Math.random() * 20 - 10);

      el.style.left = `${left}px`;
      el.style.top = `${top}px`;
      el.style.setProperty("--x", `${(Math.random() * 160 - 80).toFixed(2)}px`);
      el.style.setProperty("--r", `${(Math.random() * 60 - 30).toFixed(2)}deg`);
      el.style.fontSize = `${12 + Math.random() * 10}px`;

      container.appendChild(el);
      el.addEventListener("animationend", () => el.remove());
    }
  };

  const handleMoneyClick = (e) => {
    const clientX =
      e.clientX || (e.touches && e.touches[0] && e.touches[0].clientX);
    const clientY =
      e.clientY || (e.touches && e.touches[0] && e.touches[0].clientY);
    if (!clientX || !clientY) return;
    spawnMoney(clientX, clientY, 12);
  };

  const howItWorksSteps = [
    {
      icon: FileText,
      title: "Registration",
      desc: "Complete KYC verification and register your account",
    },
    {
      icon: Users,
      title: "Join Group",
      desc: "Select and join your preferred chit group",
    },
    {
      icon: TrendingUp,
      title: "Monthly Contribution",
      desc: "Pay your fixed monthly installment",
    },
    {
      icon: Award,
      title: "Auction Process",
      desc: "Bid for the chit amount in monthly auctions",
    },
    {
      icon: Zap,
      title: "Receive Amount",
      desc: "Get your chit amount minus the dividend",
    },
  ];

  const comparePlans = [
    {
      feature: "Monthly Payment",
      p1: "₹4,000",
      p2: "₹8,000",
      p3: "₹12,000",
      p4: "₹20,000",
      p5: "₹40,000",
      p6: "₹1,00000",
      p7: "₹2,00000",
        p8: "₹4,00000",
    },
    {
      feature: "Total Value",
      p1: "₹1 Lakh",
      p2: "₹2 Lakh",
      p3: "₹3 Lakh",
      p4: "₹5 Lakh",
      p5: "₹10 Lakh",
      p6: "₹25 Lakh",
      p7: "₹50 Lakh",
      p8: "₹1 Crore",
    },
    {
      feature: "Duration",
      p1: "25 Months",
      p2: "25 Months",
      p3: "25 Months",
      p4: "25 Months",
      p5: "25 Months",
      p6: "25 Months",
      p7: "25 Months",
      p8: "25 Months",
    },
    {
      feature: "Members",
      p1: "25",
      p2: "25",
      p3: "25",
      p4: "25",
      p5: "25",
      p6: "25",
      p7: "25",
      p8: "25",
    },
    {
      feature: "Auction Priority",
      p1: "Standard",
      p2: "Priority",
      p3: "High Priority",
      p4: "High Priority",
      p5: "High Priority",
      p6: "High Priority",
      p7: "High Priority",
      p8: "High Priority",
    },
    {
      feature: "Eligibility",
      p1: "Full KYC",
      p2: "Full KYC",
      p3: "Full KYC",
      p4: "Full KYC",
      p5: "Full KYC",
      p6: "Full KYC",
      p7: "Full KYC",
      p8: "Full KYC",
    },
  ];

  return (
    <div className="plans-page">
      {/* <Seo
        title="Plans"
        description="Compare chit fund plans from ₹1 lakh to ₹50 lakh with monthly contributions, benefits, and simple savings calculators."
        keywords="chit fund plans, chit schemes, monthly contribution calculator, savings plans"
      /> */}
      {/* Hero Section */}
      <section className="plans-hero">
        <div className="container">
          <div className="plans-hero-content">
            <h2>
              Chit <span className="highlight">Plans</span>
            </h2>
            <p>Choose from our range of flexible chit fund schemes</p>
          </div>
        </div>
      </section>

      {/* Plan Table Section */}
      <section className="section plans-table-section">
        <div className="container">
          <div className="section-title">
            <h2>
              Available <span className="highlight">Chit Plans</span>
            </h2>
            <p>Select the plan that best fits your financial goals</p>
          </div>

          <div className="plans-table-wrapper">
            <table className="plans-table">
              <thead>
                <tr>
                  <th>Plan</th>
                  <th>Monthly</th>
                  <th>Duration</th>
                  <th>Members</th>
                  <th>Bonus / Benefit</th>
                  <th>Eligibility</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {plans.map((plan) => (
                  <tr key={plan.id}>
                    <td className="plan-name-cell">{plan.name}</td>
                    <td>₹{plan.monthly}</td>
                    <td>{plan.duration}</td>
                    <td>{plan.members}</td>
                    <td>{plan.bonus}</td>
                    <td>{plan.eligibility}</td>
                    <td>
                      <button
                        className="btn btn-primary table-btn"
                        onClick={() => handleApplyNow(plan)}
                      >
                        Apply Now
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Plan Cards for Mobile */}
          <div className="plans-cards-mobile">
            {plans.map((plan) => (
              <div key={plan.id} className="plan-card-mobile">
                <div className="plan-header-mobile">
                  <h3>{plan.name}</h3>
                  <span className="plan-amount-mobile">
                    ₹{(plan.amount / 100000).toFixed(0)} Lakh
                  </span>
                </div>
                <div className="plan-details-mobile">
                  <div className="detail-row">
                    <span>Monthly Payment</span>
                    <strong>₹{plan.monthly.toLocaleString()}</strong>
                  </div>
                  <div className="detail-row">
                    <span>Duration</span>
                    <strong>{plan.duration}</strong>
                  </div>
                  <div className="detail-row">
                    <span>Bonus</span>
                    <strong>{plan.bonus}</strong>
                  </div>
                  <div className="detail-row">
                    <span>Eligibility</span>
                    <strong>{plan.eligibility}</strong>
                  </div>
                </div>
                <button
                  className="btn btn-primary plan-btn-mobile"
                  onClick={() => handleApplyNow(plan)}
                >
                  Apply Now <ChevronRight size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EMI Calculator Section */}
      <section className="section calculator-section">
        <div className="container">
          {/* Section Heading */}
          <div className="section-title">
            <h2>
              Chit <span className="highlight">Calculator</span>
            </h2>
            <p>
              Calculate your monthly contribution for a 25-member, 25-month chit
              fund.
            </p>
          </div>

          <div className="calculator-container">
            {/* ================= Left Box ================= */}
            <div className="calculator-box">
              <h3 className="box-title">Calculator Details</h3>

              <div className="calculator-form">
                {/* Chit Value */}
                <div className="calculator-input">
                  <label>Chit Value</label>

                  <select
                    value={calculatorData.planAmount}
                    onChange={(e) =>
                      setCalculatorData({
                        ...calculatorData,
                        planAmount: Number(e.target.value),
                      })
                    }
                  >
                    <option value={100000}>₹1 Lakh</option>
                    <option value={200000}>₹2 Lakh</option>
                    <option value={300000}>₹3 Lakh</option>
                    <option value={500000}>₹5 Lakh</option>
                    <option value={1000000}>₹10 Lakh</option>
                    <option value={2500000}>₹25 Lakh</option>
                      <option value={5000000}>₹50 Lakh</option>
                        <option value={10000000}>₹1 Crore</option>
                  </select>
                </div>

                {/* Members */}
                <div className="calculator-input">
                  <label>Members</label>

                  <input type="text" value="25 Members" readOnly />
                </div>

                {/* Duration */}
                <div className="calculator-input">
                  <label>Duration</label>

                  <input type="text" value="25 Months" readOnly />
                </div>

                {/* Commission */}
                <div className="calculator-input">
                  <label>Foreman Commission</label>

                  <input type="text" value="5%" readOnly />
                </div>
              </div>
            </div>

            {/* ================= Right Box ================= */}
            <div className="result-box">
              <h3 className="box-title">Calculation Result</h3>

              <div className="calculator-results">
                {/* Monthly Payment */}
                <div className="result-card">
                  <div className="result-icon">
                    <Calculator size={26} />
                  </div>

                  <div className="result-content">
                    <span className="result-label">Monthly Payment</span>

                    <span className="result-value">
                      ₹{Math.round(emiResult.monthly).toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                {/* Total Contribution */}
                <div className="result-card">
                  <div className="result-icon">
                    <TrendingUp size={26} />
                  </div>

                  <div className="result-content">
                    <span className="result-label">Total Contribution</span>

                    <span className="result-value">
                      ₹{emiResult.totalContribution.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                {/* Foreman Commission */}
                <div className="result-card highlight-card">
                  <div className="result-icon">
                    <Award size={26} />
                  </div>

                  <div className="result-content">
                    <span className="result-label">
                      Foreman Commission (5%)
                    </span>

                    <span className="result-value">
                      ₹{emiResult.foremanCommission.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                {/* Summary */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="section how-works-section">
        <div className="container">
          <div className="section-title">
            <h2>
              How <span className="highlight">Chit Fund Works</span>
            </h2>
            <p>Simple steps to start your savings journey</p>
          </div>

          <div className="how-works-grid">
            {howItWorksSteps.map((step, index) => (
              <div key={index} className="how-works-card">
                <div className="step-number">{index + 1}</div>
                <div className="step-icon">
                  <step.icon size={28} />
                </div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compare Plans Section */}
      <section className="section compare-section">
        <div className="container">
          <div className="section-title">
            <h2>
              Compare <span className="highlight">Plans</span>
            </h2>
            <p>Find the perfect plan that matches your needs</p>
          </div>

          <div className="compare-table-wrapper">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Features</th>
                  <th>₹1 Lakh</th>
                  <th>₹2 Lakh</th>
                  <th>₹3 Lakh</th>
                  <th>₹5 Lakh</th>
                  <th>₹10 Lakh</th>
                  <th>₹25 Lakh</th>
                   <th>₹50 Lakh</th>
                    <th>₹1 Crore</th>
                </tr>
              </thead>
              <tbody>
                {comparePlans.map((row, index) => (
                  <tr key={index}>
                    <td className="feature-cell">{row.feature}</td>
                    <td>{row.p1}</td>
                    <td>{row.p2}</td>
                    <td>{row.p3}</td>
                    <td>{row.p4}</td>
                    <td>{row.p5}</td>
                    <td>{row.p6}</td>
                    <td>{row.p7}</td>
                    <td>{row.p8}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Maturity Calculator Section */}
      <section className="financialcalculater-section">
        <div className="financialcalculater-container">
          <h2 className="financialcalculater-heading">
            Smart Financial Calculators
          </h2>

          <p className="financialcalculater-subheading">
            Plan your savings and chit fund investments with our powerful
            calculators.
          </p>

          <div className="financialcalculater-grid">
            <button
              className="financialcalculater-card"
              onClick={() => setActiveModal("saving")}
            >
              <i className="fas fa-piggy-bank"></i>
              <h4>Saving Goal Calculator</h4>
            </button>

            <button
              className="financialcalculater-card"
              onClick={() => setActiveModal("eligibility")}
            >
              <i className="fas fa-check-circle"></i>
              <h4>Chit Plan Eligibility</h4>
            </button>

            <button
              className="financialcalculater-card"
              onClick={() => setActiveModal("budget")}
            >
              <i className="fas fa-wallet"></i>
              <h4>Monthly Budget</h4>
            </button>

            <button
              className="financialcalculater-card"
              onClick={() => setActiveModal("goal")}
            >
              <i className="fas fa-bullseye"></i>
              <h4>Goal Achievement</h4>
            </button>

            <button
              className="financialcalculater-card"
              onClick={() => setActiveModal("contribution")}
            >
              <i className="fas fa-coins"></i>
              <h4>Chit Contribution</h4>
            </button>

            <button
              className="financialcalculater-card"
              onClick={() => setActiveModal("auction")}
            >
              <i className="fas fa-gavel"></i>
              <h4>Chit Auction</h4>
            </button>

            <button
              className="financialcalculater-card"
              onClick={() => setActiveModal("dividend")}
            >
              <i className="fas fa-chart-pie"></i>
              <h4>Dividend Distribution</h4>
            </button>
          </div>

          {/* monthly budget */}
          {activeModal === "budget" && (
            <div className="calculator-modal-overlay">
              <div className="calculator-modal">
                <span
                  className="close-btn"
                  onClick={() => setActiveModal(null)}
                >
                  ×
                </span>

                <h3>Monthly Budget Calculator</h3>

                <input
                  type="number"
                  placeholder="Monthly Income"
                  onChange={(e) =>
                    setBudget({
                      ...budget,
                      income: e.target.value,
                    })
                  }
                />

                <input
                  type="number"
                  placeholder="Rent"
                  onChange={(e) =>
                    setBudget({
                      ...budget,
                      rent: e.target.value,
                    })
                  }
                />

                <input
                  type="number"
                  placeholder="Food Expenses"
                  onChange={(e) =>
                    setBudget({
                      ...budget,
                      food: e.target.value,
                    })
                  }
                />

                <input
                  type="number"
                  placeholder="Transport Expenses"
                  onChange={(e) =>
                    setBudget({
                      ...budget,
                      transport: e.target.value,
                    })
                  }
                />

                <input
                  type="number"
                  placeholder="Other Expenses"
                  onChange={(e) =>
                    setBudget({
                      ...budget,
                      other: e.target.value,
                    })
                  }
                />

                <button onClick={calculateBudget}>Calculate</button>

                {budget.result && (
                  <div className="result-box">{budget.result}</div>
                )}
              </div>
            </div>
          )}

          {/* calculate -contribution */}
          {activeModal === "contribution" && (
            <div className="calculator-modal-overlay">
              <div className="calculator-modal">
                <span
                  className="close-btn"
                  onClick={() => setActiveModal(null)}
                >
                  ×
                </span>

                <h3>Chit Contribution Calculator</h3>

                <input
                  type="number"
                  placeholder="Chit Value"
                  onChange={(e) =>
                    setContribution({
                      ...contribution,
                      chitValue: e.target.value,
                    })
                  }
                />

                <input
                  type="number"
                  placeholder="Number Of Members"
                  onChange={(e) =>
                    setContribution({
                      ...contribution,
                      members: e.target.value,
                    })
                  }
                />

                <button onClick={calculateContribution}>Calculate</button>

                {contribution.result && (
                  <div className="result-box">{contribution.result}</div>
                )}
              </div>
            </div>
          )}

          {/* Saving Goal Modal */}

          {activeModal === "saving" && (
            <div className="calculator-modal-overlay">
              <div className="calculator-modal">
                <span
                  className="close-btn"
                  onClick={() => setActiveModal(null)}
                >
                  ×
                </span>

                <h3>Saving Goal Calculator</h3>

                <input
                  type="number"
                  placeholder="Target Amount"
                  onChange={(e) =>
                    setSavingGoal({
                      ...savingGoal,
                      target: e.target.value,
                    })
                  }
                />

                <input
                  type="number"
                  placeholder="Months"
                  onChange={(e) =>
                    setSavingGoal({
                      ...savingGoal,
                      months: e.target.value,
                    })
                  }
                />

                <button onClick={calculateSavingGoal}>Calculate</button>

                {savingGoal.result && (
                  <div className="result-box">{savingGoal.result}</div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* modal-2 */}

        {activeModal === "eligibility" && (
          <div className="calculator-modal-overlay">
            <div className="calculator-modal">
              <span className="close-btn" onClick={() => setActiveModal(null)}>
                ×
              </span>

              <h3>Chit Plan Eligibility Calculator</h3>

              <input
                type="number"
                placeholder="Monthly Income"
                onChange={(e) =>
                  setEligibility({
                    ...eligibility,
                    income: e.target.value,
                  })
                }
              />

              <input
                type="number"
                placeholder="Existing EMI"
                onChange={(e) =>
                  setEligibility({
                    ...eligibility,
                    emi: e.target.value,
                  })
                }
              />

              <button onClick={calculateEligibility}>Calculate</button>

              {eligibility.result && (
                <div className="result-box">{eligibility.result}</div>
              )}
            </div>
          </div>
        )}
        {/* modal-3 */}
        {activeModal === "goal" && (
          <div className="calculator-modal-overlay">
            <div className="calculator-modal">
              <span className="close-btn" onClick={() => setActiveModal(null)}>
                ×
              </span>

              <h3>Goal Achievement Calculator</h3>

              <input
                type="text"
                placeholder="Monthly Saving"
                onChange={(e) =>
                  setGoal({
                    ...goal,
                    monthlySaving: e.target.value,
                  })
                }
              />

              <input
                type="number"
                placeholder="Target Amount"
                onChange={(e) =>
                  setGoal({
                    ...goal,
                    targetAmount: e.target.value,
                  })
                }
              />

              <button onClick={calculateGoal}>Calculate</button>

              {goal.result && <div className="result-box">{goal.result}</div>}
            </div>
          </div>
        )}

        {/* modal-4 */}

        {activeModal === "auction" && (
          <div className="calculator-modal-overlay">
            <div className="calculator-modal">
              <span className="close-btn" onClick={() => setActiveModal(null)}>
                ×
              </span>

              <h3>Chit Auction Calculator</h3>

              <input
                type="number"
                placeholder="Chit Value"
                onChange={(e) =>
                  setAuction({
                    ...auction,
                    chitValue: e.target.value,
                  })
                }
              />

              <input
                type="number"
                placeholder="Auction Discount"
                onChange={(e) =>
                  setAuction({
                    ...auction,
                    discount: e.target.value,
                  })
                }
              />

              <button onClick={calculateAuction}>Calculate</button>

              {auction.result && (
                <div className="result-box">{auction.result}</div>
              )}
            </div>
          </div>
        )}

        {/* modal-5 */}

        {activeModal === "dividend" && (
          <div className="calculator-modal-overlay">
            <div className="calculator-modal">
              <span className="close-btn" onClick={() => setActiveModal(null)}>
                ×
              </span>

              <h3>Dividend Distribution Calculator</h3>

              <input
                type="number"
                placeholder="Discount Amount"
                onChange={(e) =>
                  setDividend({
                    ...dividend,
                    discount: e.target.value,
                  })
                }
              />

              <input
                type="number"
                placeholder="Members"
                onChange={(e) =>
                  setDividend({
                    ...dividend,
                    members: e.target.value,
                  })
                }
              />

              <button onClick={calculateDividend}>Calculate</button>

              {dividend.result && (
                <div className="result-box">{dividend.result}</div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* section-5 workflow */}

      <section className="workflow-section">
        {/* Background Effects */}
        <div className="bg-circle bg-circle-1"></div>
        <div className="bg-circle bg-circle-2"></div>
        <div className="bg-circle bg-circle-3"></div>

        <div className="workflow-container" ref={moneyRef}>
          {/* Header */}
          <div className="workflow-header">
            <span className="workflow-badge">25 MEMBERS EXAMPLE</span>

            <h2 className="workflow-title">How Chit Fund Works</h2>

            <p className="workflow-subtitle">
              Understand the complete monthly chit cycle with a modern visual
              workflow and smooth animations.
            </p>
          </div>

          {/* Timeline */}
          <div className="workflow-grid">
            {workflowSteps.map((step, index) => (
              <div
                key={step.id}
                className={`workflow-card ${
                  index % 2 === 0 ? "top-row" : "bottom-row"
                }`}
                style={{
                  animationDelay: `${index * 0.2}s`,
                }}
              >
                {/* Step Number */}
                <div className="step-number">
                  {String(step.id).padStart(2, "0")}
                </div>

                {/* Icon */}
                <div className="icon-wrapper">
                  <div className="icon-pulse"></div>

                  <div className="workflow-icon" onClick={handleMoneyClick}>
                    <i className={step.icon}></i>
                  </div>
                </div>

                {/* Content */}
                <div className="card-content">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>

                {/* Arrow */}
                {step.id !== 8 && (
                  <div className="arrow-line">
                    <i className="fas fa-arrow-right"></i>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Example Card */}
          <div className="example-card">
            <div className="example-icon" onClick={handleMoneyClick}>
              <i className="fas fa-rupee-sign"></i>
            </div>

            <div className="example-content">
              <h3>₹8,000 Monthly Chit with 25 Members</h3>

              <p>Total Monthly Collection = ₹2,00,000</p>

              <div className="example-flow">
                Collection → Auction → Winner Receives Amount → Dividend
                Distribution → Next Month Cycle
              </div>
            </div>
          </div>

          {/* Bottom Note */}
          <div className="workflow-note">
            <i className="fas fa-lightbulb"></i>

            <span>
              This cycle repeats every month until all 25 members receive the
              chit benefit.
            </span>
          </div>
        </div>
      </section>

      {/* Application Form Modal */}
    </div>
  );
};

export default Plans;
