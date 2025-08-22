import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { toast } from 'react-hot-toast';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const { resetPassword } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      setLoading(true);
      await resetPassword(email);
      setResetSent(true);
      toast.success('Password reset link sent!');
    } catch (error) {
      console.error('Reset password error:', error);
      toast.error('Failed to send password reset email. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-32 pb-16 bg-gray-50">
        <div className="container-fluid max-w-md">
          <div className="bg-white p-8 rounded-lg shadow-md">
            {!resetSent ? (
              <>
                <h1 className="text-3xl font-serif font-medium mb-6 text-center">Reset Your Password</h1>
                <p className="text-elite-gray mb-8 text-center">
                  Enter your email address and we'll send you a link to reset your password.
                </p>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                      Email address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-elite-accent focus:border-elite-accent sm:text-sm"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-elite-accent hover:bg-elite-accent/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-elite-accent"
                  >
                    {loading ? 'Sending...' : 'Send Reset Link'}
                  </button>
                </form>
              </>
            ) : (
              <>
                <h1 className="text-3xl font-serif font-medium mb-6 text-center">Check Your Email</h1>
                <p className="text-elite-gray mb-8 text-center">
                  A password reset link has been sent to your email.
                </p>
                <p className="text-elite-gray mb-8 text-center">
                  Please check your inbox and follow the instructions to reset your password.
                </p>
              </>
            )}
            <div className="mt-6 text-center">
              <Link to="/login" className="text-elite-accent hover:underline">
                Back to Login
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
} 