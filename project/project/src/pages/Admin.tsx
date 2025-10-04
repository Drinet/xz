import { useState, useEffect } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { supabase, Order } from '../lib/supabase';
import { Loader, Package, Mail, Calendar, ExternalLink } from 'lucide-react';

export function Admin() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [session, setSession] = useState<any>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSigningIn, setIsSigningIn] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        fetchOrders();
      } else {
        setIsLoading(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        fetchOrders();
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setOrders(data || []);
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError('Failed to load orders');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSigningIn(true);
    setError('');

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;
    } catch (err: any) {
      setError(err.message || 'Failed to sign in');
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  const updateOrderStatus = async (orderId: string, newStatus: Order['status']) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', orderId);

      if (error) throw error;
      fetchOrders();
    } catch (err) {
      console.error('Error updating order:', err);
      alert('Failed to update order status');
    }
  };

  if (!session) {
    return (
      <div className="min-h-screen bg-white font-body">
        <Header />
        <main className="pt-20 pb-32">
          <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-warmgray rounded-2xl p-8 border border-gray-200">
              <h1 className="font-heading font-bold text-3xl text-navy mb-6 text-center">
                Admin Login
              </h1>
              <form onSubmit={handleSignIn} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-navy mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal"
                  />
                </div>
                <div>
                  <label htmlFor="password" className="block text-sm font-semibold text-navy mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal"
                  />
                </div>
                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-red-700 text-sm">{error}</p>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={isSigningIn}
                  className="w-full bg-orange text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange/90 transition-colors disabled:opacity-50"
                >
                  {isSigningIn ? 'Signing in...' : 'Sign In'}
                </button>
              </form>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white font-body">
        <Header />
        <main className="pt-20 pb-32">
          <div className="flex items-center justify-center">
            <Loader className="w-8 h-8 text-teal animate-spin" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-white font-body">
      <Header />

      <main className="pt-20 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="font-heading font-bold text-4xl text-navy">Orders Dashboard</h1>
            <button
              onClick={handleSignOut}
              className="text-gray-600 hover:text-navy transition-colors font-medium"
            >
              Sign Out
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-4 mb-8">
            <div className="bg-warmgray rounded-xl p-6 border border-gray-200">
              <div className="text-3xl font-bold text-navy mb-2">
                {orders.filter((o) => o.status === 'pending').length}
              </div>
              <div className="text-sm text-gray-600">Pending</div>
            </div>
            <div className="bg-warmgray rounded-xl p-6 border border-gray-200">
              <div className="text-3xl font-bold text-navy mb-2">
                {orders.filter((o) => o.status === 'in_progress').length}
              </div>
              <div className="text-sm text-gray-600">In Progress</div>
            </div>
            <div className="bg-warmgray rounded-xl p-6 border border-gray-200">
              <div className="text-3xl font-bold text-navy mb-2">
                {orders.filter((o) => o.status === 'completed').length}
              </div>
              <div className="text-sm text-gray-600">Completed</div>
            </div>
            <div className="bg-warmgray rounded-xl p-6 border border-gray-200">
              <div className="text-3xl font-bold text-navy mb-2">{orders.length}</div>
              <div className="text-sm text-gray-600">Total Orders</div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-warmgray border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Order</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Customer</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Package</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-navy">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Package className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-900 font-mono">
                            {order.id.slice(0, 8)}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-navy">{order.name}</div>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <Mail className="w-3 h-3" />
                          {order.email}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900 capitalize">{order.package}</div>
                        {order.hosting && (
                          <div className="text-xs text-teal">+ Hosting</div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            updateOrderStatus(order.id, e.target.value as Order['status'])
                          }
                          className={`text-xs px-3 py-1 rounded-full font-medium ${getStatusColor(
                            order.status
                          )} border-0 cursor-pointer`}
                        >
                          <option value="pending">Pending</option>
                          <option value="in_progress">In Progress</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <Calendar className="w-3 h-3" />
                          {new Date(order.created_at).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => {
                            const details = `
Order ID: ${order.id}
Customer: ${order.name}
Email: ${order.email}
Package: ${order.package}
Hosting: ${order.hosting ? 'Yes' : 'No'}
Domain: ${order.domain || 'Not specified'}
Status: ${order.status}

Description:
${order.description}
                            `;
                            alert(details);
                          }}
                          className="text-teal hover:text-teal/80 text-sm font-medium flex items-center gap-1"
                        >
                          View Details
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {orders.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No orders yet. They'll appear here once customers start ordering.
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
