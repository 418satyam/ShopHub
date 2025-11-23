import { AlertCircle, CheckCircle, MapPin } from 'lucide-react';

interface CashOnDeliveryProps {
  onValidationChange: (isValid: boolean) => void;
}

export default function CashOnDelivery({ onValidationChange }: CashOnDeliveryProps) {
  // Cash on delivery is always valid - no validation needed
  const handleChange = () => {
    onValidationChange(true);
  };

  // Validate on mount
  if (typeof window !== 'undefined') {
    onValidationChange(true);
  }

  return (
    <div className="bg-gray-50 p-6 rounded-lg space-y-4">
      <div className="flex items-center space-x-2 mb-6">
        <MapPin className="h-5 w-5 text-blue-600" />
        <h4 className="font-semibold text-gray-900">Cash on Delivery</h4>
      </div>

      <div className="space-y-4">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
            <div>
              <h5 className="font-semibold text-green-900 mb-1">No Payment Now</h5>
              <p className="text-sm text-green-800">
                You can pay after receiving your order at your doorstep.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h5 className="font-semibold text-blue-900 mb-3 flex items-center space-x-2">
            <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">
              ℹ
            </span>
            <span>How Cash on Delivery Works</span>
          </h5>
          <ol className="text-sm text-blue-900 space-y-2 ml-8">
            <li className="flex items-start space-x-2">
              <span className="flex-shrink-0 font-bold">1.</span>
              <span>Complete your order</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="flex-shrink-0 font-bold">2.</span>
              <span>Receive order confirmation with tracking</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="flex-shrink-0 font-bold">3.</span>
              <span>Our delivery partner will bring your order</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="flex-shrink-0 font-bold">4.</span>
              <span>Pay the delivery person upon receipt</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="flex-shrink-0 font-bold">5.</span>
              <span>Receive your items</span>
            </li>
          </ol>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
            <div>
              <h5 className="font-semibold text-amber-900 mb-1">Important Notes</h5>
              <ul className="text-sm text-amber-800 space-y-1">
                <li>• Please keep the exact cash amount ready</li>
                <li>• Your delivery address must be correct</li>
                <li>• Ensure someone is available to receive the order</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-gray-100 rounded-lg p-4">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600">24-48</div>
              <p className="text-sm text-gray-600">Hours Delivery</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">100%</div>
              <p className="text-sm text-gray-600">Secure</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
