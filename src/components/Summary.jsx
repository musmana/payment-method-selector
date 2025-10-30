import React from 'react';

const Summary = ({ selectedMethod, onBack }) => {
  const getMethodDetails = (methodId) => {
    const methods = {
      cod: { name: 'Cash on Delivery', icon: '💵', color: 'from-green-500 to-emerald-600' },
      upi: { name: 'UPI', icon: '📱', color: 'from-blue-500 to-cyan-600' },
      card: { name: 'Debit/Credit Card', icon: '💳', color: 'from-purple-500 to-pink-600' }
    };
    return methods[methodId] || methods.cod;
  };

  const method = getMethodDetails(selectedMethod);

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-3">Order Summary</h1>
        <p className="text-white/80 text-lg">Review your payment selection</p>
      </div>

      <div className="glass-effect rounded-2xl p-8 border-2 border-white/20 shadow-2xl shadow-white/10">
        <div className="text-center mb-8">
          <div
            className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${method.color} flex items-center justify-center text-3xl shadow-lg mx-auto mb-4`}
          >
            {method.icon}
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Payment Method Selected</h2>
          <p className="text-white/70">You have chosen to pay with</p>
        </div>

        <div className="text-center">
          <div className="inline-block glass-effect rounded-xl px-8 py-4 border border-white/20 mb-6">
            <h3 className="text-3xl font-bold text-white bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              {method.name}
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="glass-effect rounded-xl p-4 text-center">
            <div className="text-white/60 text-sm mb-1">Order Total</div>
            <div className="text-xl font-bold text-white">$149.99</div>
          </div>
          <div className="glass-effect rounded-xl p-4 text-center">
            <div className="text-white/60 text-sm mb-1">Delivery</div>
            <div className="text-xl font-bold text-white">Free</div>
          </div>
          <div className="glass-effect rounded-xl p-4 text-center">
            <div className="text-white/60 text-sm mb-1">Total</div>
            <div className="text-xl font-bold text-white">$149.99</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onBack}
            className="px-8 py-3 rounded-xl glass-effect border border-white/20 text-white font-semibold hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
          >
            Change Payment Method
          </button>
          <button className="px-8 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
            Confirm Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Summary;