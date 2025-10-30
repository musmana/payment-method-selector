import React, { useState } from 'react';
import PaymentMethod from './components/PaymentMethod';
import Summary from './components/Summary';

function App() {
  const [selectedMethod, setSelectedMethod] = useState('');
  const [showSummary, setShowSummary] = useState(false);

  const handleMethodChange = (method) => {
    setSelectedMethod(method);
    // Auto-navigate to summary after 1 second when a method is selected
    setTimeout(() => {
      setShowSummary(true);
    }, 1000);
  };

  const handleBack = () => {
    setShowSummary(false);
  };

  return (
    <div className="min-h-screen py-8">
      {!showSummary ? (
        <PaymentMethod 
          selectedMethod={selectedMethod} 
          onMethodChange={handleMethodChange} 
        />
      ) : (
        <Summary 
          selectedMethod={selectedMethod} 
          onBack={handleBack} 
        />
      )}
      
      {/* Footer */}
      <div className="text-center mt-12">
        <p className="text-white/50 text-sm">
          Built with React + Vite + Tailwind CSS
        </p>
      </div>
    </div>
  );
}

export default App;