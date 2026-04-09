// App.jsx - Complete TOTVS ERP System Integration

import React from 'react';
import Login from './modules/Login';
import ProductManagement from './modules/ProductManagement';
import TaxFiscal from './modules/TaxFiscal';

const App = () => {
  return (
    <div>
      <h1>TOTVS ERP System</h1>
      <Login />
      <ProductManagement />
      <TaxFiscal />
      {/* Add more modules as needed */}
    </div>
  );
};

export default App;