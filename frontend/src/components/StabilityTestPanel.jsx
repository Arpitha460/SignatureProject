// Stability Test Component - Temporary for debugging
import { useEffect, useState } from 'react';

export const StabilityTestPanel = ({ products }) => {
  const [testResults, setTestResults] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Run initial tests
    const results = runTests();
    setTestResults(results);
  }, [products]);

  const runTests = () => {
    const issues = [];
    const warnings = [];

    // Test 1: Check products array
    if (!Array.isArray(products)) {
      issues.push('Products is not an array');
      return { passed: false, issues, warnings, tests: {} };
    }

    // Test 2: Check each product
    const productTests = products.map((product, index) => {
      const productIssues = [];
      
      if (!product) {
        productIssues.push(`Product ${index} is ${product}`);
      } else {
        if (!product.id) productIssues.push(`Product ${index}: missing id`);
        if (!product.name) productIssues.push(`Product ${index}: missing name`);
        if (!Array.isArray(product.colors)) {
          productIssues.push(`Product ${index}: colors not array (${typeof product.colors})`);
        }
        if (!Array.isArray(product.sizes)) {
          productIssues.push(`Product ${index}: sizes not array (${typeof product.sizes})`);
        }
      }
      
      return { index, passed: productIssues.length === 0, issues: productIssues };
    });

    const failedProducts = productTests.filter(t => !t.passed);
    if (failedProducts.length > 0) {
      issues.push(`${failedProducts.length} products have issues`);
    }

    // Test 3: Verify no undefined renders
    const undefinedCount = products.filter(p => !p || !p.id).length;
    if (undefinedCount > 0) {
      warnings.push(`${undefinedCount} products would not render properly`);
    }

    return {
      passed: issues.length === 0 && failedProducts.length === 0,
      totalProducts: products.length,
      validProducts: productTests.filter(t => t.passed).length,
      issues,
      warnings,
      failedProducts,
    };
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 bg-blue-600 text-white px-3 py-2 rounded text-xs z-40 hover:bg-blue-700"
        data-testid="stability-test-btn"
      >
        🧪 Tests ({testResults?.totalProducts || 0} products)
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 w-80 bg-white border border-gray-300 rounded shadow-lg z-40 max-h-96 overflow-y-auto p-4">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-bold text-sm">Stability Tests</h3>
        <button
          onClick={() => setIsOpen(false)}
          className="text-xs hover:bg-gray-200 px-2 py-1 rounded"
        >
          ✕
        </button>
      </div>

      {testResults && (
        <div className="space-y-2 text-xs">
          <div className={`p-2 rounded ${testResults.passed ? 'bg-green-100' : 'bg-red-100'}`}>
            <strong>{testResults.passed ? '✅ All Tests Passed' : '❌ Tests Failed'}</strong>
          </div>

          <div className="bg-gray-100 p-2 rounded">
            <p><strong>Total Products:</strong> {testResults.totalProducts}</p>
            <p><strong>Valid Products:</strong> {testResults.validProducts}/{testResults.totalProducts}</p>
          </div>

          {testResults.issues.length > 0 && (
            <div className="bg-red-50 p-2 rounded border border-red-200">
              <strong className="text-red-800">Issues:</strong>
              <ul className="mt-1">
                {testResults.issues.map((issue, i) => (
                  <li key={i} className="text-red-700">• {issue}</li>
                ))}
              </ul>
            </div>
          )}

          {testResults.warnings.length > 0 && (
            <div className="bg-yellow-50 p-2 rounded border border-yellow-200">
              <strong className="text-yellow-800">Warnings:</strong>
              <ul className="mt-1">
                {testResults.warnings.map((warning, i) => (
                  <li key={i} className="text-yellow-700">• {warning}</li>
                ))}
              </ul>
            </div>
          )}

          {testResults.failedProducts && testResults.failedProducts.length > 0 && (
            <div className="bg-blue-50 p-2 rounded border border-blue-200">
              <strong className="text-blue-800">Failed Products:</strong>
              <ul className="mt-1 max-h-32 overflow-y-auto">
                {testResults.failedProducts.slice(0, 5).map((p, i) => (
                  <li key={i} className="text-blue-700 text-xs">
                    • Product {p.index}: {p.issues[0]}
                  </li>
                ))}
                {testResults.failedProducts.length > 5 && (
                  <li className="text-blue-700 text-xs italic">...and {testResults.failedProducts.length - 5} more</li>
                )}
              </ul>
            </div>
          )}

          <div className="mt-3 pt-2 border-t text-xs text-gray-600">
            <p>📝 Check browser console for detailed logs</p>
          </div>
        </div>
      )}
    </div>
  );
};
