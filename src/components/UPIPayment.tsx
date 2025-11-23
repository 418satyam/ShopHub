import { useState } from 'react';
import { Smartphone } from 'lucide-react';

interface UPIPaymentProps {
  onValidationChange: (isValid: boolean) => void;
  upiId: string;
  onUpiIdChange: (id: string) => void;
}

export default function UPIPayment({ onValidationChange, upiId, onUpiIdChange }: UPIPaymentProps) {
  const [error, setError] = useState('');

  const validateUPI = (id: string) => {
    const upiRegex = /^[a-zA-Z0-9._-]{3,}@[a-zA-Z]{3,}$/;
    return upiRegex.test(id);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    onUpiIdChange(value);
    if (error) setError('');
  };

  const handleBlur = () => {
    if (upiId.trim()) {
      if (!validateUPI(upiId)) {
        setError('Invalid UPI ID format. Use format like: yourname@bankname');
        onValidationChange(false);
      } else {
        setError('');
        onValidationChange(true);
      }
    } else {
      setError('UPI ID is required');
      onValidationChange(false);
    }
  };

  return (
    <div className="bg-gray-50 p-6 rounded-lg space-y-4">
      <div className="flex items-center space-x-2 mb-6">
        <Smartphone className="h-5 w-5 text-blue-600" />
        <h4 className="font-semibold text-gray-900">UPI Payment</h4>
      </div>

      <div>
        <label htmlFor="upi-id" className="block text-sm font-medium text-gray-700 mb-2">
          UPI ID *
        </label>
        <input
          type="text"
          id="upi-id"
          value={upiId}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="yourname@bankname"
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            error ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        <p className="text-xs text-gray-500 mt-1">
          Examples: yourname@okhdfcbank, user@ibl, mobile@axis
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-3">
        <h5 className="font-semibold text-blue-900 flex items-center space-x-2">
          <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">
            ℹ
          </span>
          <span>How UPI Payment Works</span>
        </h5>
        <ul className="text-sm text-blue-900 space-y-2 ml-8">
          <li>Enter your UPI ID above</li>
          <li>You'll receive a payment request on your registered phone</li>
          <li>Approve the payment in your bank's app</li>
          <li>Instant payment confirmation</li>
        </ul>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-3">
        <p className="text-sm text-green-900">
          <strong>✓ UPI is instant and secure:</strong> Your bank handles the payment directly.
        </p>
      </div>
    </div>
  );
}
