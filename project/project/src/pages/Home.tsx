import { Palette, Clock, CircleCheck as CheckCircle, ArrowRight, Code, Upload, Rocket, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { TemplatePreview } from '../components/TemplatePreview';

export function Home() {
  return (
    <div className="min-h-screen bg-white font-body">
      <Header />

      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-warmgray via-white to-teal/5 pt-20 pb-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-teal/10 text-teal px-4 py-2 rounded-full mb-6 border border-teal/20">
                <span className="text-sm font-medium">Clean, responsive, modern.</span>
              </div>
              <h1 className="font-heading font-bold text-5xl sm:text-6xl lg:text-7xl text-navy mb-6 leading-tight">
                Get a custom website in 2–5 days
              </h1>
              <p className="text-xl sm:text-2xl text-gray-600 mb-8 leading-relaxed">
                Starting at <span className="text-teal font-semibold line-through opacity-60">50</span> <span className="text-teal font-bold text-3xl">42</span>
              </p>
              <p className="text-lg text-gray-500 mb-10 max-w-2xl mx-auto">
                Tell us what you want. We'll build it fast and deliver working code you can host or we can host for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/order"
                  className="group bg-orange text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange/90 transition-all duration-200 shadow-lg hover:shadow-xl inline-flex items-center justify-center gap-2"
                >
                  Order my site
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/templates"
                  className="bg-white text-navy px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-200 border-2 border-navy inline-flex items-center justify-center"
                >
                  See templates
                </Link>
              </div>
            </div>
          </div>
          <div className="absolute top-20 left-10 w-72 h-72 bg-teal/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange/10 rounded-full blur-3xl"></div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading font-bold text-4xl sm:text-5xl text-navy mb-4">
                How It Works
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                Three simple steps to your new website
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="text-center">
                <div className="bg-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Upload className="w-8 h-8 text-teal" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-navy mb-3">Tell us what you want</h3>
                <p className="text-gray-600 leading-relaxed">
                  Fill a short form and upload logos, images, or a sketch.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-orange/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Code className="w-8 h-8 text-orange" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-navy mb-3">We build it fast</h3>
                <p className="text-gray-600 leading-relaxed">
                  We craft a clean, responsive site by hand with expert polish.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-navy/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Rocket className="w-8 h-8 text-navy" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-navy mb-3">You get the site</h3>
                <p className="text-gray-600 leading-relaxed">
                  ZIP download or live site on your own domain. Free 1 revision.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-warmgray">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading font-bold text-4xl sm:text-5xl text-navy mb-4">
                Why Choose SiteSprint?
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                We combine speed, quality, and affordability to deliver exceptional websites
              </p>
            </div>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="group bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="bg-teal/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal group-hover:scale-110 transition-all duration-300">
                  <Clock className="w-7 h-7 text-teal group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-navy mb-3">Fast delivery</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  2–5 day turnaround
                </p>
              </div>

              <div className="group bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="bg-orange/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange group-hover:scale-110 transition-all duration-300">
                  <Code className="w-7 h-7 text-orange group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-navy mb-3">Real code</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Next.js + Tailwind CSS. Deploy anywhere.
                </p>
              </div>

              <div className="group bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="bg-navy/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-navy group-hover:scale-110 transition-all duration-300">
                  <DollarSign className="w-7 h-7 text-navy group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-navy mb-3">Affordable</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  42 / 68 packages
                </p>
              </div>

              <div className="group bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="bg-teal/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal group-hover:scale-110 transition-all duration-300">
                  <Palette className="w-7 h-7 text-teal group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-navy mb-3">Quality control</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  Manual finishing by a developer
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading font-bold text-4xl sm:text-5xl text-navy mb-4">
                Simple, Transparent Pricing
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                Choose the package that fits your needs
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl p-8 border-2 border-gray-200 hover:border-teal transition-all duration-300">
                <h3 className="font-heading font-bold text-2xl text-navy mb-2">Basic</h3>
                <div className="mb-6">
                  <span className="text-3xl font-bold text-gray-400 line-through mr-3">50</span>
                  <span className="text-5xl font-bold text-teal">42</span>
                  <span className="text-gray-500 ml-2">one-time</span>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-teal flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">One-page landing (Hero, About, Services, Contact)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-teal flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">Responsive & mobile-first</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-teal flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">2–3 day delivery</span>
                  </li>
                </ul>
                <Link
                  to="/order"
                  className="block text-center bg-gray-100 text-navy px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                >
                  Order Basic
                </Link>
              </div>

              <div className="bg-teal rounded-2xl p-8 border-2 border-teal relative shadow-2xl transform md:scale-105">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-orange text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
                <h3 className="font-heading font-bold text-2xl text-white mb-2">Standard</h3>
                <div className="mb-6">
                  <span className="text-3xl font-bold text-white/60 line-through mr-3">80</span>
                  <span className="text-5xl font-bold text-white">68</span>
                  <span className="text-white/80 ml-2">one-time</span>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                    <span className="text-white">Up to 3 pages (Landing + About + Services/Gallery + Contact)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                    <span className="text-white">Custom colors & logo integration</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                    <span className="text-white">Contact form + setup instructions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                    <span className="text-white">2–5 day delivery</span>
                  </li>
                </ul>
                <Link
                  to="/order"
                  className="block text-center bg-orange text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange/90 transition-colors shadow-lg"
                >
                  Order Standard
                </Link>
              </div>
            </div>
            <p className="text-center text-gray-500 mt-8">
              + 10/month optional hosting — or download the ZIP and host yourself.
            </p>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-br from-warmgray to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="font-heading font-bold text-4xl sm:text-5xl text-navy mb-4">
                Starter Templates
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                Choose from our curated collection of professional designs
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300">
                <div className="h-48 flex items-center justify-center bg-gray-50 p-4">
                  <TemplatePreview type="minimal" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-xl text-navy mb-2">Minimal</h3>
                  <p className="text-gray-600 text-sm mb-4">Text-first, simple blocks</p>
                  <Link
                    to="/templates"
                    className="block text-center text-teal font-semibold hover:underline"
                  >
                    View details →
                  </Link>
                </div>
              </div>

              <div className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300">
                <div className="h-48 flex items-center justify-center bg-gray-50 p-4">
                  <TemplatePreview type="photo-forward" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-xl text-navy mb-2">Photo-forward</h3>
                  <p className="text-gray-600 text-sm mb-4">Big hero image, gallery</p>
                  <Link
                    to="/templates"
                    className="block text-center text-teal font-semibold hover:underline"
                  >
                    View details →
                  </Link>
                </div>
              </div>

              <div className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300">
                <div className="h-48 flex items-center justify-center bg-gray-50 p-4">
                  <TemplatePreview type="conversion" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-xl text-navy mb-2">Conversion</h3>
                  <p className="text-gray-600 text-sm mb-4">Pricing cards, email capture</p>
                  <Link
                    to="/templates"
                    className="block text-center text-teal font-semibold hover:underline"
                  >
                    View details →
                  </Link>
                </div>
              </div>
            </div>
            <div className="text-center mt-8">
              <Link
                to="/templates"
                className="inline-flex items-center gap-2 text-navy font-semibold hover:text-teal transition-colors"
              >
                View all templates
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white border-y border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-warmgray rounded-2xl p-8 md:p-12 text-center">
              <blockquote className="mb-6">
                <p className="text-xl text-gray-700 italic leading-relaxed mb-4">
                  "Fast, clean, and exactly what I wanted. My site looked professional and was delivered quickly."
                </p>
                <footer className="text-gray-600 font-medium">
                  — Anna, freelance photographer
                </footer>
              </blockquote>
            </div>
          </div>
        </section>

        <section className="py-16 bg-warmgray">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-heading font-bold text-3xl text-navy mb-4">
                Quick Questions
              </h2>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="font-semibold text-navy mb-2">How do I pay?</h3>
                <p className="text-gray-600">
                  After you submit the order we'll send payment instructions (Stripe link).
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-gray-200">
                <h3 className="font-semibold text-navy mb-2">Can you host it?</h3>
                <p className="text-gray-600">
                  Yes — $10/month optional. We can also provide the ZIP.
                </p>
              </div>
            </div>
            <div className="text-center mt-8">
              <Link
                to="/faq"
                className="inline-flex items-center gap-2 text-navy font-semibold hover:text-teal transition-colors"
              >
                View all FAQs
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 bg-navy">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-heading font-bold text-4xl sm:text-5xl text-white mb-6">
              Ready to Launch Your Website?
            </h2>
            <p className="text-xl text-gray-300 mb-10">
              Let's build something amazing together. Get in touch today and see your vision come to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/order"
                className="bg-orange text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange/90 transition-all duration-200 shadow-lg hover:shadow-xl inline-flex items-center justify-center gap-2"
              >
                Start Your Order
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="mailto:hello@sitesprint.app"
                className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-all duration-200 border border-white/30 inline-flex items-center justify-center"
              >
                Contact Us
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
