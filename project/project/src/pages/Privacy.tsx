import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

export function Privacy() {
  return (
    <div className="min-h-screen bg-white font-body">
      <Header />

      <main className="pt-20 pb-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading font-bold text-5xl text-navy mb-4">Privacy Policy</h1>
          <p className="text-gray-500 mb-12">Last updated: January 2025</p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">1. Information We Collect</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We collect information you provide directly to us when you:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
                <li>Place an order through our website</li>
                <li>Contact us via email</li>
                <li>Use our services</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mb-4">
                This information may include: name, email address, project description, domain preferences, and any files you upload.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">2. How We Use Your Information</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
                <li>Provide, maintain, and improve our services</li>
                <li>Process your orders and deliver your websites</li>
                <li>Communicate with you about your projects</li>
                <li>Send you payment instructions and receipts</li>
                <li>Respond to your questions and support requests</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">3. Information Sharing</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We do not sell, trade, or share your personal information with third parties except:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
                <li>With payment processors (Stripe) to process payments</li>
                <li>With hosting providers if you choose our hosting service</li>
                <li>When required by law or to protect our rights</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">4. Data Security</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We use industry-standard security measures to protect your personal information. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">5. Data Retention</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We retain your information for as long as necessary to provide our services and fulfill the purposes outlined in this policy. You may request deletion of your data by contacting us.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">6. Cookies</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our website uses minimal cookies for basic functionality. We do not use tracking or advertising cookies.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">7. GDPR Compliance</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                If you are located in the European Economic Area (EEA), you have certain rights under GDPR:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
                <li>Right to access your personal data</li>
                <li>Right to rectification of inaccurate data</li>
                <li>Right to erasure (right to be forgotten)</li>
                <li>Right to data portability</li>
                <li>Right to object to processing</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mb-4">
                To exercise any of these rights, contact us at hello@sitesprint.app.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">8. Children's Privacy</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our services are not directed to individuals under 18. We do not knowingly collect personal information from children.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">9. Changes to This Policy</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We may update this privacy policy from time to time. Changes will be posted on this page with an updated date.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="font-heading font-bold text-2xl text-navy mb-4">10. Contact Us</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                If you have questions about this privacy policy or our data practices, contact us at:{' '}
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
