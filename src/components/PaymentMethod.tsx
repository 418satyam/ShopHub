import { CreditCard, Smartphone, Truck } from 'lucide-react';

export type PaymentMethodType = 'card' | 'upi' | 'cash_on_delivery';

interface PaymentMethodProps {
  selectedMethod: PaymentMethodType;
  onMethodChange: (method: PaymentMethodType) => void;
}

export default function PaymentMethod({ selectedMethod, onMethodChange }: PaymentMethodProps) {
  const methods = [
    {
      id: 'card',
      name: 'Credit/Debit Card',
      description: 'Visa, Mastercard, or other major cards',
      icon: CreditCard,
    },
    {
      id: 'upi',
      name: 'UPI Payment',
      description: 'Pay using UPI ID (Unified Payments Interface)',
      icon: Smartphone,
    },
    {
      id: 'cash_on_delivery',
      name: 'Cash on Delivery',
      description: 'Pay when your order arrives',
      icon: Truck,
    },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h3>

      <div className="space-y-3">
        {methods.map((method) => {
          const Icon = method.icon;
          const isSelected = selectedMethod === method.id;

          return (
            <label
              key={method.id}
              className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all ${
                isSelected
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <input
                type="radio"
                name="payment-method"
                value={method.id}
                checked={isSelected}
                onChange={(e) => onMethodChange(e.target.value as PaymentMethodType)}
                className="mt-1 mr-4 cursor-pointer"
              />
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-1">
                  <Icon className="h-5 w-5 text-blue-600" />
                  <span className="font-semibold text-gray-900">{method.name}</span>
                </div>
                <p className="text-sm text-gray-600 ml-8">{method.description}</p>
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
}
