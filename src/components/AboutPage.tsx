import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#FAF7F2] dark:bg-gray-900">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 font-serif">About Us</h1>
        <p className="text-sm text-gray-500 mb-8">The story behind Arihant Enterprises</p>

        <div className="prose prose-sm max-w-none space-y-5 text-gray-700 dark:text-gray-300 leading-relaxed">
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-5 flex gap-5 items-start">
            <img 
              src="https://image.qwenlm.ai/generated-images/8c224163-3a11-487c-8eac-9ac89586c4eb/_result.png" 
              alt="Arihant, Founder" 
              className="w-24 h-24 rounded-full object-cover flex-shrink-0 border-4 border-white dark:border-gray-700 shadow-lg"
            />
            <div>
              <p className="text-sm text-[#8B6F47] font-medium mb-1">A note from the owner:</p>
              <p className="text-sm text-gray-700 dark:text-gray-300 italic">
                "I started this business in 2015 from a small shop in the market. My father was in the auto parts 
                business and I grew up around cars. I noticed that most car accessory shops either sell cheap stuff 
                that breaks in a month, or overpriced imported things that regular people can't afford. I wanted to 
                find the middle ground — genuine quality at honest prices. That's still what we do today."
              </p>
              <p className="text-xs text-gray-500 mt-2">— Arihant, Founder</p>
            </div>
          </div>

          <p>
            We've been selling car accessories since 2015. What started as a small shop has grown into something 
            we're genuinely proud of — not because of the numbers, but because customers keep coming back and 
            recommending us to their friends and family.
          </p>

          <p>
            We work directly with brands like <strong>GFX</strong>, <strong>Accurex</strong>, and several others 
            to bring you products that we've personally tested. If we wouldn't put it in our own cars, we don't 
            sell it. Simple as that.
          </p>

          <div className="grid grid-cols-3 gap-4 my-8">
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <p className="text-2xl font-bold text-[#8B6F47]">8+</p>
              <p className="text-xs text-gray-500 mt-1">Years in business</p>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <p className="text-2xl font-bold text-[#8B6F47]">10K+</p>
              <p className="text-xs text-gray-500 mt-1">Orders delivered</p>
            </div>
            <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <p className="text-2xl font-bold text-[#8B6F47]">15+</p>
              <p className="text-xs text-gray-500 mt-1">Brands we trust</p>
            </div>
          </div>

          <h2 className="text-lg font-bold text-gray-900 dark:text-white pt-4">Why customers trust us</h2>
          
          <div className="space-y-3">
            <div className="flex gap-3 items-start">
              <span className="text-green-600 mt-0.5">✓</span>
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-white">We actually use what we sell</p>
                <p className="text-xs text-gray-500">Every product on this site is something we've tested in our own vehicles</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-green-600 mt-0.5">✓</span>
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-white">No fake reviews, no gimmicks</p>
                <p className="text-xs text-gray-500">What you see is what you get. If a product has a flaw, we'll tell you</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-green-600 mt-0.5">✓</span>
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-white">Real humans answer the phone</p>
                <p className="text-xs text-gray-500">Call us, WhatsApp us, email us — someone who knows our products will help you</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <span className="text-green-600 mt-0.5">✓</span>
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-white">Hassle-free returns</p>
                <p className="text-xs text-gray-500">7 days to return, no questions asked. We'll even pick it up from your doorstep</p>
              </div>
            </div>
          </div>

          <h2 className="text-lg font-bold text-gray-900 dark:text-white pt-4">What our customers say</h2>
          <div className="space-y-3">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => <span key={i} className="text-[#8B6F47] text-xs">★</span>)}
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300">"Ordered the GFX mats for my Creta. Fit perfectly and quality is top notch. Delivery was quick too. Will order more stuff from here."</p>
              <p className="text-xs text-gray-400 mt-2">— Rahul S., Pune · Verified Buyer</p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => <span key={i} className="text-[#8B6F47] text-xs">★</span>)}
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300">"Good collection and fair prices. The body cover I bought is still going strong after a year. Their WhatsApp support is also very responsive."</p>
              <p className="text-xs text-gray-400 mt-2">— Priya M., Mumbai · Verified Buyer</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
