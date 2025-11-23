import { useState } from 'react';
import { CreditCard, Lock } from 'lucide-react';

interface CardPaymentProps {
  onValidationChange: (isValid: boolean) => void;
  cardData: CardData;
  onCardDataChange: (data: CardData) => void;
}

export interface CardData {
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  cvv: string;
}

export default function CardPayment({ onValidationChange, cardData, onCardDataChange }: CardPaymentProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateCardNumber = (number: string) => {
    const cleaned = number.replace(/\s/g, '');
    return cleaned.length === 16 && /^\d+$/.test(cleaned);
  };

  const validateExpiryDate = (date: string) => {
    const regex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!regex.test(date)) return false;
    const [month, year] = date.split('/');
    const expiry = new Date(2000 + parseInt(year), parseInt(month) - 1);
    return expiry > new Date();
  };

  const validateCVV = (cvv: string) => {
    return /^\d{3,4}$/.test(cvv);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!validateCardNumber(cardData.cardNumber)) {
      newErrors.cardNumber = 'Invalid card number (16 digits required)';
    }
    if (!cardData.cardHolder.trim()) {
      newErrors.cardHolder = 'Cardholder name is required';
    }
    if (!validateExpiryDate(cardData.expiryDate)) {
      newErrors.expiryDate = 'Invalid expiry date (MM/YY format)';
    }
    if (!validateCVV(cardData.cvv)) {
      newErrors.cvv = 'Invalid CVV (3-4 digits required)';
    }

    setErrors(newErrors);
    const isValid = Object.keys(newErrors).length === 0;
    onValidationChange(isValid);
    return isValid;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    value = value.replace(/(\d{4})/g, '$1 ').trim();
    if (value.length <= 19) {
      onCardDataChange({ ...cardData, cardNumber: value });
      if (errors.cardNumber) setErrors({ ...errors, cardNumber: '' });
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    if (value.length <= 5) {
      onCardDataChange({ ...cardData, expiryDate: value });
      if (errors.expiryDate) setErrors({ ...errors, expiryDate: '' });
    }
  };

  const handleCVVChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 4);
    onCardDataChange({ ...cardData, cvv: value });
    if (errors.cvv) setErrors({ ...errors, cvv: '' });
  };

  return (
    <div className="bg-gray-50 p-6 rounded-lg space-y-4">
      <div className="flex items-center space-x-2 mb-6">
        <CreditCard className="h-5 w-5 text-blue-600" />
        <h4 className="font-semibold text-gray-900">Card Details</h4>
      </div>

      <div>
        <label htmlFor="card-number" className="block text-sm font-medium text-gray-700 mb-2">
          Card Number *
        </label>
        <input
          type="text"
          id="card-number"
          value={cardData.cardNumber}
          onChange={handleCardNumberChange}
          placeholder="4111 1111 1111 1111"
          onBlur={validateForm}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono ${
            errors.cardNumber ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.cardNumber && <p className="text-red-500 text-sm mt-1">{errors.cardNumber}</p>}
        <p className="text-xs text-gray-500 mt-1">Test card: 4111 1111 1111 1111</p>
      </div>

      <div>
        <label htmlFor="card-holder" className="block text-sm font-medium text-gray-700 mb-2">
          Cardholder Name *
        </label>
        <input
          type="text"
          id="card-holder"
          value={cardData.cardHolder}
          onChange={(e) => {
            onCardDataChange({ ...cardData, cardHolder: e.target.value });
            if (errors.cardHolder) setErrors({ ...errors, cardHolder: '' });
          }}
          placeholder="John Doe"
          onBlur={validateForm}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.cardHolder ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.cardHolder && <p className="text-red-500 text-sm mt-1">{errors.cardHolder}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="expiry-date" className="block text-sm font-medium text-gray-700 mb-2">
            Expiry Date *
          </label>
          <input
            type="text"
            id="expiry-date"
            value={cardData.expiryDate}
            onChange={handleExpiryChange}
            placeholder="MM/YY"
            onBlur={validateForm}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono ${
              errors.expiryDate ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.expiryDate && <p className="text-red-500 text-sm mt-1">{errors.expiryDate}</p>}
        </div>

        <div>
          <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-2">
            CVV *
          </label>
          <div className="relative">
            <input
              type="text"
              id="cvv"
              value={cardData.cvv}
              onChange={handleCVVChange}
              placeholder="123"
              onBlur={validateForm}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono ${
                errors.cvv ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            <Lock className="absolute right-3 top-3 h-5 w-5 text-gray-400" />
          </div>
          {errors.cvv && <p className="text-red-500 text-sm mt-1">{errors.cvv}</p>}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Lock className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-blue-900">
            Your payment is secure and encrypted. We don't store your card details.
          </p>
        </div>
      </div>
    </div>
  );
}
