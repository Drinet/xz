import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

export function Terms() {
  return (
    <div className="min-h-screen bg-white font-body">
      <Header />

      <main className="pt-20 pb-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading font-bold text-5xl text-navy mb-4">Terms of Service</h1>
          <p className="text-gray-500 mb-12">Last updated: January 2025</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">1. Services</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                SiteSprint provides custom website design and development services. We offer pre-defined packages (Basic and Standard) as well as custom projects upon request.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">2. Payment Terms</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Payment is required in full before work begins. We accept payment via Stripe (credit card). Once payment is received, we will begin work on your project according to the agreed timeline.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">3. Delivery Timeline</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Basic packages: 2–3 business days
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Standard packages: 2–5 business days
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Timelines are estimates and may vary based on project complexity and revision requests. We will communicate any delays promptly.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">4. Revisions</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                All packages include 1 free revision round. A revision includes reasonable changes to content, colors, layout, and styling within the original scope.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Additional revisions are available at $20 per round. Major feature additions or scope changes are billed separately.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">5. Refund Policy</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Refunds are available before work begins. Once we start development, refunds are not provided. However, we will work with you through revisions to ensure satisfaction.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                If we fail to deliver a website within a reasonable timeframe, a full refund will be provided.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">6. Ownership</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Upon full payment, you own 100% of the code and design. You may use, modify, and distribute the website as you see fit.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">7. Hosting Services</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Optional hosting is provided at $10/month. This includes basic server hosting and SSL certificate. You may cancel hosting at any time with 30 days notice.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Alternatively, we provide source code that you can host on your own infrastructure.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">8. Content Responsibility</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                You are responsible for providing all content (text, images, logos). You warrant that you have the rights to use all content provided. SiteSprint is not liable for any copyright infringement related to customer-provided content.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">9. Limitation of Liability</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                SiteSprint is not liable for any indirect, incidental, or consequential damages arising from the use of our services. Our total liability is limited to the amount you paid for the service.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">10. Changes to Terms</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We reserve the right to modify these terms at any time. Changes will be posted on this page with an updated date.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">11. Contact</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                For questions about these terms, contact us at:{' '}
                <a href="mailto:hello@sitesprint.app" className="text-teal hover:underline">
                  hello@sitesprint.app
                </a>
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
