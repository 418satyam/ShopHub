import { CheckCircle } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function OrderSuccess() {
  const location = useLocation() as { state: { orderId?: string; email?: string } } as any;
  const orderId = location.state?.orderId ?? '';
  const email = location.state?.email ?? '';

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Order Placed Successfully!</h1>
        {orderId && (
          <p className="text-sm text-gray-500 mb-2">
            Order ID: <span className="font-mono font-semibold">{orderId}</span>
          </p>
        )}
        {email && (
          <p className="text-gray-600 mb-8">A confirmation email will be sent to <strong>{email}</strong>.</p>
        )}
        <Link to="/" className="w-full inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
