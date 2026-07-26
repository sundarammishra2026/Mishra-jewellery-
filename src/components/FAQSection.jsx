import { useState } from "react";
import { faq } from "../data/faq";
import { FaPlus, FaMinus } from "react-icons/fa";

function FAQSection() {

  const [open, setOpen] = useState(null);

  const toggleFAQ = (id) => {
    setOpen(open === id ? null : id);
  };

  return (
    <section className="py-24 bg-gray-50">

      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[5px] text-yellow-600 font-semibold">
            FAQ
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Frequently Asked Questions
          </h2>

        </div>

        <div className="space-y-5">

          {faq.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >

              <button
                onClick={() => toggleFAQ(item.id)}
                className="w-full flex justify-between items-center p-6 text-left"
              >

                <span className="font-semibold text-lg">
                  {item.question}
                </span>

                {
                  open === item.id
                    ? <FaMinus />
                    : <FaPlus />
                }

              </button>

              {
                open === item.id && (

                  <div className="px-6 pb-6 text-gray-600 leading-8">

                    {item.answer}

                  </div>

                )
              }

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default FAQSection;