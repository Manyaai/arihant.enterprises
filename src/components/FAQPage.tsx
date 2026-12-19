import React, { useState } from 'react';

const FAQPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = [
    {
      category: 'Orders & Payment',
      q: 'How long does delivery take?',
      a: 'Most orders are delivered within 3-5 business days. Metro cities usually get it in 2-3 days. We ship via Delhivery and Blue Dart.'
    },
    {
      category: 'Orders & Payment',
      q: 'Do you offer Cash on Delivery?',
      a: 'Yes! COD is available on all orders across India. No extra charges. You can also pay via UPI, cards, or net banking.'
    },
    {
      category: 'Returns & Refunds',
      q: 'What is your return policy?',
      a: 'We offer 7-day easy returns. If the product doesn\'t fit or you\'re not satisfied, just call us and we\'ll arrange a pickup from your doorstep. Full refund, no questions asked.'
    },
    {
      category: 'Product Information',
      q: 'Will these products fit my car?',
      a: 'Most of our products are universal fit. For car mats and seat covers, we have options for hatchback, sedan, and SUV. If you\'re unsure, WhatsApp us your car model and we\'ll guide you.'
    },
    {
      category: 'Product Information',
      q: 'Are the products original/branded?',
      a: 'Yes, we only sell genuine products from authorized distributors. Every product comes with the brand\'s warranty. We\'ve been in this business since 2015 and reputation matters to us.'
    },
    {
      category: 'Orders & Payment',
      q: 'How do I track my order?',
      a: 'Once your order is shipped, we\'ll send you a tracking link via WhatsApp/SMS. You can also track it from the "Track Order" page using your order ID.'
    },
    {
      category: 'Product Information',
      q: 'Do you install the products?',
      a: 'We don\'t provide installation services, but most products are easy to fit yourself. For seat covers and complex items, we can recommend local installers in your city. Just ask us!'
    },
    {
      category: 'Orders & Payment',
      q: 'Can I get a bulk/corporate order?',
      a: 'Absolutely! We handle bulk orders for fleet owners, corporate gifting, and resellers. Contact us on WhatsApp or email for special pricing.'
    },
    {
      category: 'Orders & Payment',
      q: 'What payment methods do you accept?',
      a: 'We accept Cash on Delivery (COD), UPI (Google Pay, PhonePe, Paytm), credit/debit cards, and net banking. All online payments are processed securely.'
    },
    {
      category: 'Returns & Refunds',
      q: 'How do I initiate a return?',
      a: 'Simply call us or WhatsApp within 7 days of delivery. We\'ll arrange a pickup from your doorstep. Once we receive the product, your refund will be processed within 3-5 business days.'
    }
  ];

  const filteredFaqs = searchQuery
    ? faqs.filter(faq => 
        faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.a.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : faqs;

  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white font-serif mb-2">Frequently Asked Questions</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Find answers to common questions</p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative">
            <input
              type="text"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-800 dark:text-gray-200 placeholder-gray-400 focus:outline-none focus:border-[#8B6F47]"
            />
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* FAQ List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                aria-expanded={openIndex === index}
              >
                <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white pr-4">
                  {faq.q}
                </span>
                <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  openIndex === index ? 'bg-[#8B6F47] text-white rotate-180' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                }`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5 animate-slide-up">
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{faq.a}</p>
                  <p className="text-xs text-gray-400 mt-2">{faq.category}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredFaqs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-4xl mb-3">🔍</p>
            <p className="text-gray-600 dark:text-gray-400">No questions found matching your search</p>
          </div>
        )}

        <div className="text-center mt-12 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-200 dark:border-blue-800">
          <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">Still have questions?</p>
          <a
            href="https://wa.me/919876543210?text=Hi%2C%20I%20have%20a%20question"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-2.5 rounded-full transition-all text-sm"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Chat with us on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQPage;
