"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "How long does shipping take?",
    answer: "For domestic orders within Accra and larger cities in Ghana, shipping takes 1-2 business days. For regional orders outside major cities, expect delivery within 3-5 business days. International shipping details can be found on our Shipping Policy page.",
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 30-day return policy for all unworn, unwashed items in their original packaging with tags attached. Sale items and accessories are final sale. Please refer to our Return & Refund Policy page for instructions.",
  },
  {
    question: "Can I cancel or modify my order?",
    answer: "Since we process and pack orders quickly, modifications or cancellations are only possible within 1 hour of placing the order. Please contact our support team immediately at info@coolclick.com.",
  },
  {
    question: "Where are your products shipped from?",
    answer: "All items are securely packaged and shipped directly from our flagship fulfillment center located in Accra, Ghana.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major local payment methods including MTN Mobile Money, Telecel Cash, and AT Money, as well as Visa and Mastercard credit/debit cards.",
  },
  {
    question: "How do I choose the correct size?",
    answer: "We offer a detailed Size Guide page featuring standard measurements for clothing (chest, waist, hip sizes) and shoe sizes. We recommend checking these charts before checking out.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="py-12 md:py-20 max-w-3xl mx-auto space-y-12">
      <header className="space-y-3">
        <h1 className="font-display text-4xl sm:text-5xl leading-tight">FAQ</h1>
        <p className="text-sm uppercase tracking-widest text-muted">Frequently Asked Questions</p>
      </header>

      <section className="divide-y divide-line border-t border-b border-line bg-paper rounded shadow-sm overflow-hidden">
        {FAQS.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={index} className="transition-colors">
              <button
                onClick={() => toggleItem(index)}
                className="w-full text-left py-5 px-6 flex justify-between items-center hover:bg-stone/10 transition-colors"
              >
                <span className="font-medium text-sm sm:text-base text-ink">{faq.question}</span>
                {isOpen ? (
                  <ChevronUp size={16} className="text-muted shrink-0" />
                ) : (
                  <ChevronDown size={16} className="text-muted shrink-0" />
                )}
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  isOpen ? "max-h-48 opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                }`}
              >
                <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-muted leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
