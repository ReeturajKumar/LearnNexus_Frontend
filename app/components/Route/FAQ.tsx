/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import { useGetHeroDataQuery } from "@/redux/features/layout/layoutApi";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { HiMinus, HiPlus, HiChevronLeft, HiChevronRight } from "react-icons/hi";
import faqImg from "@/public/assets/FAQ.png";

type Props = {};

const defaultFaqs = [
  {
    _id: "1",
    question: "Will I get lifetime access to the courses?",
    answer: "Yes! Once you enroll in any course on LearnNexus, you get lifetime access to all course materials, future updates, and downloadable resources."
  },
  {
    _id: "2",
    question: "Can I access the courses on mobile devices?",
    answer: "Absolutely! LearnNexus is fully responsive across desktop, tablet, and mobile devices so you can learn anytime, anywhere."
  },
  {
    _id: "3",
    question: "Do I receive a certificate upon completion?",
    answer: "Yes, you will receive a verified Certificate of Completion upon finishing all modules and passing the course assessments."
  },
  {
    _id: "4",
    question: "What is the refund policy?",
    answer: "We offer a 7-day money-back guarantee. If you are not satisfied with the course content, contact our support team within 7 days of purchase for a full refund."
  },
  {
    _id: "5",
    question: "Are there hands-on projects included in the courses?",
    answer: "Yes! All courses feature real-world, hands-on projects designed to build your portfolio and give you practical experience."
  },
  {
    _id: "6",
    question: "How can I get mentor support during learning?",
    answer: "You can ask questions directly in the course discussion forum or join our live Q&A sessions to get assistance from expert instructors."
  },
  {
    _id: "7",
    question: "Are prerequisites required before starting?",
    answer: "Each course lists clear prerequisites on its landing page. Most beginner courses require no prior coding experience at all."
  },
  {
    _id: "8",
    question: "Can I download videos for offline viewing?",
    answer: "Offline viewing is supported via our mobile app, allowing you to download lessons and watch them without an internet connection."
  },
  {
    _id: "9",
    question: "How do assignments and code reviews work?",
    answer: "Submit your code through our built-in code editor or GitHub repositories to receive detailed feedback from course instructors."
  }
];

const FAQ = (props: Props) => {
  const { data } = useGetHeroDataQuery("FAQ", {});
  const [activeQuestion, setActiveQuestion] = useState<string | null>("1");
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(0);

  const questionsPerPage = 3;

  useEffect(() => {
    if (data?.layout?.faq && data.layout.faq.length > 0) {
      setQuestions(data.layout.faq);
    }
  }, [data]);

  const toggleQuestion = (id: any) => {
    setActiveQuestion(activeQuestion === id ? null : id);
  };

  const displayQuestions = questions.length > 0 ? questions : defaultFaqs;
  const totalPages = Math.ceil(displayQuestions.length / questionsPerPage);

  const paginatedQuestions = displayQuestions.slice(
    currentPage * questionsPerPage,
    (currentPage + 1) * questionsPerPage
  );

  const handlePrev = () => {
    if (currentPage > 0) {
      const prevPage = currentPage - 1;
      setCurrentPage(prevPage);
      setActiveQuestion(displayQuestions[prevPage * questionsPerPage]._id);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      setActiveQuestion(displayQuestions[nextPage * questionsPerPage]._id);
    }
  };

  return (
    <section className="w-full max-w-7xl mx-auto px-3 max-[360px]:px-2.5 sm:px-6 lg:px-8 pt-2 sm:pt-4 pb-12 sm:pb-16">
      <div className="flex flex-col min-[768px]:flex-row items-center gap-8 lg:gap-12">
        
        {/* Left Side Column - FAQ Image */}
        <div className="w-full min-[768px]:w-1/2 flex justify-center">
          <Image
            src={faqImg}
            width={600}
            height={600}
            alt="FAQ Illustration"
            className="w-full max-w-[320px] sm:max-w-[420px] min-[768px]:max-w-[500px] object-contain rounded-2xl"
          />
        </div>

        {/* Right Side Column - Title Header, Subtitle, Bottom-Right Prev/Next Buttons & 3-Question Column */}
        <div className="w-full min-[768px]:w-1/2 font-sans">
          
          {/* Header */}
          <div className="w-full text-center min-[768px]:text-left mb-2 sm:mb-3">
            <h2 className="text-xl max-[360px]:text-lg sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-black leading-tight">
              Frequently Asked <span className="text-brand-sage">Questions</span>
            </h2>
            <p className="text-xs sm:text-base text-slate-custom font-medium mt-1.5 sm:mt-2">
              Everything you need to know about our courses and learning platform.
            </p>
          </div>

          {/* Small Prev / Next Circular Icon Buttons at Bottom of Title/Subtitle in Right Corner */}
          <div className="w-full flex justify-end items-center gap-1.5 mb-3 sm:mb-4">
            <button
              onClick={handlePrev}
              disabled={currentPage === 0}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center bg-white border border-gray-200 text-black hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition duration-200"
              aria-label="Previous FAQs"
            >
              <HiChevronLeft size={16} />
            </button>
            <button
              onClick={handleNext}
              disabled={currentPage >= totalPages - 1}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center bg-brand-sage text-white hover:bg-sage-hover disabled:opacity-40 disabled:cursor-not-allowed transition duration-200"
              aria-label="Next FAQs"
            >
              <HiChevronRight size={16} />
            </button>
          </div>

          {/* 1 Column List of 3 Questions */}
          <div className="w-full space-y-3 sm:space-y-4 min-h-[220px]">
            {paginatedQuestions.map((q) => {
              const isOpen = activeQuestion === q._id;
              return (
                <div
                  key={q._id || q.question}
                  className="bg-white border border-gray-200 rounded-2xl p-3.5 sm:p-4 font-sans transition-all duration-300"
                >
                  <button
                    className="flex items-center justify-between w-full text-left focus:outline-none group gap-3"
                    onClick={() => toggleQuestion(q._id)}
                  >
                    <span className="font-bold text-sm sm:text-base text-black group-hover:text-brand-sage transition duration-200 leading-snug">
                      {q.question}
                    </span>
                    <span className="p-1 sm:p-1.5 rounded-full bg-gray-100 text-black group-hover:bg-brand-sage/15 group-hover:text-brand-sage transition duration-200 shrink-0">
                      {isOpen ? (
                        <HiMinus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-black group-hover:text-brand-sage" />
                      ) : (
                        <HiPlus className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-black group-hover:text-brand-sage" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-xs sm:text-sm text-slate-custom leading-relaxed font-normal pt-2 border-t border-gray-100">
                      {q.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default FAQ;
