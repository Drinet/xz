import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

export function FAQ() {
  const faqs = [
    {
      category: 'Getting Started',
      questions: [
        {
          q: 'How do I place an order?',
          a: 'Simply fill out our order form with your requirements, and we\'ll send you payment instructions via email.',
        },
        {
          q: 'How do I pay?',
          a: 'After you submit the order, we\'ll send payment instructions (Stripe link) to your email. We accept all major credit cards.',
        },
        {
          q: 'Do I need to pay upfront?',
          a: 'Yes, we require payment before starting work to ensure we can dedicate time to your project.',
        },
      ],
    },
    {
      category: 'Delivery & Timeline',
      questions: [
        {
          q: 'How long does it take?',
          a: 'Basic packages are delivered in 2–3 days, Standard packages in 2–5 days. We\'ll give you a specific timeline after reviewing your requirements.',
        },
        {
          q: 'What if I need it faster?',
          a: 'Contact us at hello@sitesprint.app and we\'ll see if we can accommodate rush delivery for an additional fee.',
        },
        {
          q: 'How will I receive my website?',
          a: 'You\'ll receive a ZIP file with all the code, setup instructions, and deployment guide. If you chose hosting, we\'ll also provide the live URL.',
        },
      ],
    },
    {
      category: 'Hosting & Technical',
      questions: [
        {
          q: 'Can you host it?',
          a: 'Yes — 10/month optional. We can also provide the ZIP file so you can host it yourself anywhere.',
        },
        {
          q: 'What technology do you use?',
          a: 'We build sites with modern tech: Next.js, React, Tailwind CSS. All sites are responsive, fast, and SEO-friendly.',
        },
        {
          q: 'Can I host it myself?',
          a: 'Absolutely! We provide complete source code that you can host on Vercel, Netlify, or any hosting provider.',
        },
        {
          q: 'Do I own the code?',
          a: 'Yes, you own 100% of the code. No restrictions, no recurring licenses.',
        },
      ],
    },
    {
      category: 'Revisions & Changes',
      questions: [
        {
          q: 'Do you offer revisions?',
          a: 'Yes! Every package includes 1 free revision. Additional revisions are 20 each.',
        },
        {
          q: 'What counts as a revision?',
          a: 'A revision is a round of changes to content, colors, layout, or copy. Major feature additions would be considered additional work.',
        },
        {
          q: 'Can I request changes after delivery?',
          a: 'Yes, but changes after your free revision are billed at 20 per revision.',
        },
      ],
    },
    {
      category: 'Features & Customization',
      questions: [
        {
          q: 'Can I customize the templates?',
          a: 'Absolutely! Templates are just starting points. We\'ll customize colors, fonts, layout, and content to match your brand.',
        },
        {
          q: 'Can you integrate third-party services?',
          a: 'Yes! We can integrate email forms, analytics, payment processors (Stripe), and more. Let us know in the order form.',
        },
        {
          q: 'Do you handle logo design?',
          a: 'We don\'t offer logo design, but if you provide your logo, we\'ll integrate it beautifully into your site.',
        },
        {
          q: 'Can you add e-commerce?',
          a: 'Basic Stripe integration is available. For full e-commerce stores, please contact us for a custom quote.',
        },
      ],
    },
    {
      category: 'Support & Refunds',
      questions: [
        {
          q: 'What if I\'m not happy?',
          a: 'We offer 1 free revision to make it right. If there\'s a serious issue, contact us and we\'ll work it out.',
        },
        {
          q: 'Do you offer refunds?',
          a: 'We offer refunds before work begins. Once we start building, refunds are not available, but we\'ll work with you until you\'re satisfied.',
        },
        {
          q: 'Do you provide ongoing support?',
          a: 'Optional hosting includes basic maintenance and updates as needed.',
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white font-body">
      <Header />

      <main className="pt-20 pb-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="font-heading font-bold text-5xl text-navy mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-gray-600">
              Everything you need to know about SiteSprint
            </p>
          </div>

          <div className="space-y-12">
            {faqs.map((category, idx) => (
              <div key={idx}>
                <h2 className="font-heading font-bold text-2xl text-navy mb-6 pb-2 border-b-2 border-teal">
                  {category.category}
                </h2>
                <div className="space-y-6">
                  {category.questions.map((item, qIdx) => (
                    <div key={qIdx} className="bg-warmgray rounded-xl p-6 border border-gray-200">
                      <h3 className="font-semibold text-lg text-navy mb-2">{item.q}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-br from-navy to-navy/90 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="font-heading font-bold text-3xl mb-4">Still have questions?</h2>
            <p className="text-gray-300 mb-6">
              We're here to help! Send us an email and we'll get back to you quickly.
            </p>
            <a
              href="mailto:hello@sitesprint.app"
              className="inline-block bg-orange text-white px-8 py-3 rounded-lg font-semibold hover:bg-orange/90 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
