import { useState, FormEvent, useEffect } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { CircleCheck as CheckCircle, Upload, Loader } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { supabase } from '../lib/supabase';

export function Order() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedTemplate = location.state?.template;

  const paymentSuccess = searchParams.get('success') === 'true';
  const paymentCanceled = searchParams.get('canceled') === 'true';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    package: 'basic',
    hosting: false,
    description: preselectedTemplate ? `I'd like to use the ${preselectedTemplate} template. ` : '',
    domain: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (paymentCanceled) {
      setError('Payment was canceled. Please try again or contact us if you need help.');
    }
    if (paymentSuccess) {
      setSuccess(true);
    }
  }, [paymentSuccess, paymentCanceled]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const { data: orderData, error: insertError } = await supabase.from('orders').insert([
        {
          name: formData.name,
          email: formData.email,
          package: formData.package,
          hosting: formData.hosting,
          description: formData.description,
          domain: formData.domain || null,
          file_urls: null,
        },
      ]).select().single();

      if (insertError) throw insertError;

      const apiUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-checkout-session`;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          packageType: formData.package,
          orderId: orderData.id,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create payment session');
      }

      const { url } = await response.json();
      window.location.href = url;
    } catch (err) {
      console.error('Error submitting order:', err);
      setError('Failed to submit order. Please try again or contact us directly.');
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-white font-body">
        <Header />
        <main className="pt-20 pb-32">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-teal/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-teal" />
            </div>
            <h1 className="font-heading font-bold text-4xl text-navy mb-4">Payment Successful!</h1>
            <p className="text-lg text-gray-600 mb-4">
              Thank you for your order! We've received your payment and will start working on your website.
            </p>
            <p className="text-gray-500">
              Check your email at <span className="font-semibold">{formData.email}</span> for order confirmation and next steps.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-body">
      <Header />

      <main className="pt-20 pb-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="font-heading font-bold text-5xl text-navy mb-4">Order Your Website</h1>
            <p className="text-lg text-gray-600">
              Fill out the form below and we'll get started on your custom website
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="bg-warmgray rounded-2xl p-8 border border-gray-200">
                <div className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-navy mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-navy mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-navy mb-3">
                      Choose Package *
                    </label>
                    <div className="space-y-3">
                      <label className="flex items-start gap-3 p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-teal transition-colors">
                        <input
                          type="radio"
                          name="package"
                          value="basic"
                          checked={formData.package === 'basic'}
                          onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                          className="mt-1 text-teal focus:ring-teal"
                        />
                        <div className="flex-1">
                          <div className="font-semibold text-navy">Basic - <span className="line-through opacity-60">50</span> 42</div>
                          <div className="text-sm text-gray-600">One-page landing, 2–3 day delivery</div>
                        </div>
                      </label>

                      <label className="flex items-start gap-3 p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:border-teal transition-colors">
                        <input
                          type="radio"
                          name="package"
                          value="standard"
                          checked={formData.package === 'standard'}
                          onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                          className="mt-1 text-teal focus:ring-teal"
                        />
                        <div className="flex-1">
                          <div className="font-semibold text-navy">Standard - <span className="line-through opacity-60">80</span> 68</div>
                          <div className="text-sm text-gray-600">Up to 3 pages, custom colors, 2–5 day delivery</div>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="flex items-start gap-3 p-4 bg-white border border-gray-300 rounded-lg cursor-pointer hover:border-teal transition-colors">
                      <input
                        type="checkbox"
                        checked={formData.hosting}
                        onChange={(e) => setFormData({ ...formData, hosting: e.target.checked })}
                        className="mt-1 text-teal focus:ring-teal"
                      />
                      <div className="flex-1">
                        <div className="font-semibold text-navy">Add Hosting - 10/month</div>
                        <div className="text-sm text-gray-600">We'll host and maintain your site for you</div>
                      </div>
                    </label>
                  </div>

                  <div>
                    <label htmlFor="description" className="block text-sm font-semibold text-navy mb-2">
                      Project Description *
                    </label>
                    <textarea
                      id="description"
                      required
                      rows={6}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent"
                      placeholder="Tell us about your website... What's it for? What pages do you need? What's your style? Include any specific requirements."
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      Be as detailed as possible. Include colors, fonts, examples of sites you like, etc.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="domain" className="block text-sm font-semibold text-navy mb-2">
                      Preferred Domain (optional)
                    </label>
                    <input
                      type="text"
                      id="domain"
                      value={formData.domain}
                      onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent"
                      placeholder="mywebsite.com"
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      If you have a domain in mind, let us know
                    </p>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <Upload className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-navy mb-1">Have logos or images?</h4>
                        <p className="text-sm text-gray-600">
                          After submitting this form, we'll send you an email with instructions for uploading files.
                        </p>
                      </div>
                    </div>
                  </div>

                  {error && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                      <p className="text-red-700 text-sm">{error}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-orange text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange/90 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader className="w-5 h-5 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      'Submit Order'
                    )}
                  </button>

                  <p className="text-sm text-gray-500 text-center">
                    By submitting, you agree to our{' '}
                    <a href="/terms" className="text-teal hover:underline">
                      Terms of Service
                    </a>
                  </p>
                </div>
              </form>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-navy rounded-2xl p-8 text-white sticky top-24">
                <h3 className="font-heading font-bold text-2xl mb-6">What Happens Next?</h3>
                <ol className="space-y-6">
                  <li className="flex gap-4">
                    <div className="bg-teal rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Submit Order</h4>
                      <p className="text-gray-300 text-sm">Fill out this form with your requirements</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="bg-teal rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Get Payment Link</h4>
                      <p className="text-gray-300 text-sm">We'll email you a secure payment link</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="bg-teal rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">We Build</h4>
                      <p className="text-gray-300 text-sm">Your site is crafted in 2–5 days</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="bg-teal rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">
                      4
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Delivery</h4>
                      <p className="text-gray-300 text-sm">Receive your site + 1 free revision</p>
                    </div>
                  </li>
                </ol>

                <div className="mt-8 pt-6 border-t border-white/20">
                  <p className="text-sm text-gray-300">
                    Questions?{' '}
                    <a href="mailto:hello@sitesprint.app" className="text-teal hover:underline">
                      Email us
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
