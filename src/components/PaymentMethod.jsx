import React from 'react';

const PaymentMethod = ({ selectedMethod, onMethodChange }) => {
  const paymentMethods = [
    {
      id: 'cod',
      name: 'Cash on Delivery',
      icon: '💵',
      description: 'Pay when you receive your order',
      color: 'from-green-500 to-emerald-600'
    },
    {
      id: 'upi',
      name: 'UPI',
      icon: '📱',
      description: 'Fast and secure UPI payments',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      id: 'card',
      name: 'Debit/Credit Card',
      icon: '💳',
      description: 'Pay with your card securely',
      color: 'from-purple-500 to-pink-600'
    }
  ];

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-3">Choose Payment Method</h1>
        <p className="text-white/80 text-lg">Select your preferred payment option</p>
      </div>

      <div className="space-y-4">
        {paymentMethods.map((method) => (
          <div
            key={method.id}
            className={`relative cursor-pointer transition-all duration-300 transform hover:scale-105 ${
              selectedMethod === method.id ? 'scale-105' : ''
            }`}
            onClick={() => onMethodChange(method.id)}
          >
            <div
              className={`glass-effect rounded-2xl p-6 border-2 transition-all duration-300 ${
                selectedMethod === method.id
                  ? 'border-white shadow-2xl shadow-white/20'
                  : 'border-white/20 hover:border-white/40'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-r ${method.color} flex items-center justify-center text-2xl shadow-lg`}
                >
                  {method.icon}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-white">
                      {method.name}
                    </h3>
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                        selectedMethod === method.id
                          ? 'border-white bg-white'
                          : 'border-white/40'
                      }`}
                    >
                      {selectedMethod === method.id && (
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>
                      )}
                    </div>
                  </div>
                  <p className="text-white/70 mt-1">{method.description}</p>
                </div>
              </div>
            </div>

            {/* Selection glow effect */}
            {selectedMethod === method.id && (
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/10 to-white/5 blur-xl -z-10"></div>
            )}
          </div>
        ))}
      </div>

      {selectedMethod && (
        <div className="mt-8 text-center">
          <div className="inline-flex items-center space-x-2 glass-effect rounded-full px-6 py-3">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            <span className="text-white font-medium">
              Selected: {paymentMethods.find(m => m.id === selectedMethod)?.name}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentMethod;