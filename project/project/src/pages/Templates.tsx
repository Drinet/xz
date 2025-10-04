import { ArrowRight, CircleCheck as CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { TemplatePreview } from '../components/TemplatePreview';

export function Templates() {
  const templates = [
    {
      id: 'minimal',
      name: 'Minimal',
      description: 'Text-first, simple blocks',
      color: 'gray',
      features: ['Clean typography', 'Minimal design', 'Fast loading', 'Perfect for consultants'],
      gradient: 'from-gray-100 to-gray-200',
      borderColor: 'border-gray-300',
    },
    {
      id: 'photo-forward',
      name: 'Photo-forward',
      description: 'Big hero image, gallery',
      color: 'teal',
      features: ['Large hero images', 'Photo gallery', 'Image-centric', 'Perfect for photographers'],
      gradient: 'from-teal/20 to-teal/40',
      borderColor: 'border-teal',
    },
    {
      id: 'conversion',
      name: 'Conversion',
      description: 'Pricing cards, email capture',
      color: 'orange',
      features: ['Pricing tables', 'Email capture forms', 'Call-to-action focus', 'Perfect for SaaS'],
      gradient: 'from-orange/20 to-orange/40',
      borderColor: 'border-orange',
    },
    {
      id: 'portfolio',
      name: 'Portfolio',
      description: 'Showcase your work',
      color: 'navy',
      features: ['Project showcase', 'Case studies', 'Work gallery', 'Perfect for creatives'],
      gradient: 'from-navy/20 to-navy/40',
      borderColor: 'border-navy',
    },
    {
      id: 'business',
      name: 'Business',
      description: 'Professional company site',
      color: 'teal',
      features: ['Service highlights', 'Team section', 'Testimonials', 'Perfect for agencies'],
      gradient: 'from-teal/30 to-teal/50',
      borderColor: 'border-teal',
    },
    {
      id: 'restaurant',
      name: 'Restaurant',
      description: 'Menu and location',
      color: 'orange',
      features: ['Menu display', 'Location map', 'Hours & contact', 'Perfect for food businesses'],
      gradient: 'from-orange/30 to-orange/50',
      borderColor: 'border-orange',
    },
  ];

  return (
    <div className="min-h-screen bg-white font-body">
      <Header />

      <main className="pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="font-heading font-bold text-5xl sm:text-6xl text-navy mb-6">
              Choose Your Template
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
              Start with one of our professionally designed templates. Each can be fully customized to match your brand.
            </p>
            <p className="text-gray-500">
              Don't see what you want? Describe your vision in the order form and we'll build it from scratch.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {templates.map((template) => (
              <div
                key={template.id}
                className="bg-white rounded-2xl overflow-hidden border-2 border-gray-200 hover:border-teal transition-all duration-300 hover:shadow-xl"
              >
                <div className="h-56 flex items-center justify-center bg-gray-50">
                  <TemplatePreview type={template.id as any} />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-bold text-2xl text-navy mb-2">{template.name}</h3>
                  <p className="text-gray-600 mb-4">{template.description}</p>
                  <ul className="space-y-2 mb-6">
                    {template.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-teal flex-shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/order"
                    state={{ template: template.id }}
                    className="block text-center bg-teal text-white px-6 py-3 rounded-lg font-semibold hover:bg-teal/90 transition-colors"
                  >
                    Use this template
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-warmgray to-white rounded-2xl p-8 md:p-12 text-center border border-gray-200">
            <h2 className="font-heading font-bold text-3xl text-navy mb-4">
              Want something completely custom?
            </h2>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              No problem! Describe your vision in the order form and we'll design and build exactly what you need.
            </p>
            <Link
              to="/order"
              className="inline-flex items-center gap-2 bg-orange text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange/90 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Start Custom Order
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
