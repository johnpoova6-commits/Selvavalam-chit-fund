import { useState } from "react";

import { ChevronDown } from "lucide-react";
import faqData from "./faqdata";

const FAQ = () => {
  const categories = Object.keys(faqData);

  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [openIndex, setOpenIndex] = useState(null);

  const handleCategory = (category) => {
    setActiveCategory(category);
    setOpenIndex(null);
  };

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="FAQSection">
      <div className="FAQContainer">
        {/* Heading */}
        <div className="FAQHeadingWrapper">
          <h2 className="FAQHeading">
            <span className="testimonial-sepspan"> Frequently </span>Asked
            Questions
          </h2>
        </div>

        <div className="FAQWrapper">
          {/* Sidebar */}
          <aside className="FAQSidebar">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategory(category)}
                className={`FAQTab ${
                  activeCategory === category ? "FAQTabActive" : ""
                }`}
              >
                {category}
              </button>
            ))}
          </aside>

          {/* Right Content */}
          <div className="FAQContent">
            {/* Header */}
            <div className="FAQContentHeader">
              <h3>{activeCategory}</h3>
            </div>

            {/* Accordion */}
            <div className="FAQAccordion">
              {faqData[activeCategory].map((item, index) => {
                const isOpen = openIndex === index;

                return (
                  <div className="FAQAccordionItem" key={index}>
                    <button
                      className="FAQQuestion"
                      onClick={() => toggleAccordion(index)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.question}</span>

                      <ChevronDown
                        size={22}
                        className={`FAQIcon ${isOpen ? "FAQIconRotate" : ""}`}
                      />
                    </button>

                    <div
                      className={`FAQAnswerWrapper ${
                        isOpen ? "FAQAnswerOpen" : ""
                      }`}
                    >
                      <div className="FAQAnswer">{item.answer}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
