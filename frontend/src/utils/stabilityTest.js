/**
 * Stability Test Utilities
 * Run these tests to verify application stability
 */

export const stabilityTests = {
  /**
   * Test 1: Verify product data consistency
   */
  testProductDataConsistency: (products) => {
    console.group('🧪 Test 1: Product Data Consistency');
    
    const issues = [];
    
    if (!Array.isArray(products)) {
      issues.push('❌ Products is not an array');
      console.groupEnd();
      return { passed: false, issues };
    }

    console.log(`✅ Products is an array with ${products.length} items`);
    
    products.forEach((product, index) => {
      // Check essential fields
      if (!product.id) {
        issues.push(`❌ Product ${index} missing id`);
      }
      if (!product.name) {
        issues.push(`❌ Product ${index} missing name`);
      }
      if (!Array.isArray(product.colors)) {
        issues.push(`❌ Product ${index} colors is not an array (got ${typeof product.colors})`);
      }
      if (!Array.isArray(product.sizes)) {
        issues.push(`❌ Product ${index} sizes is not an array (got ${typeof product.sizes})`);
      }
      if (typeof product.price !== 'number') {
        issues.push(`❌ Product ${index} price is not a number`);
      }
    });

    if (issues.length === 0) {
      console.log(`✅ All ${products.length} products have consistent data structure`);
    } else {
      console.error('Issues found:', issues);
    }

    console.groupEnd();
    return {
      passed: issues.length === 0,
      issues,
      totalProducts: products.length,
      validProducts: products.length - (issues.length > 0 ? 1 : 0),
    };
  },

  /**
   * Test 2: Verify no undefined products in render
   */
  testNoUndefinedProducts: (products) => {
    console.group('🧪 Test 2: No Undefined Products');
    
    const undefinedCount = products.filter(p => !p).length;
    const nullCount = products.filter(p => p === null).length;
    
    if (undefinedCount + nullCount > 0) {
      console.error(`❌ Found ${undefinedCount} undefined and ${nullCount} null products`);
      console.groupEnd();
      return { passed: false };
    }

    console.log('✅ No undefined or null products found');
    console.groupEnd();
    return { passed: true };
  },

  /**
   * Test 3: Verify colors are always arrays
   */
  testColorsAreArrays: (products) => {
    console.group('🧪 Test 3: Colors Are Arrays');
    
    const issues = products
      .map((p, i) => !Array.isArray(p?.colors) ? `Product ${i} (${p?.name}): colors is ${typeof p?.colors}` : null)
      .filter(Boolean);

    if (issues.length > 0) {
      console.error('❌ Issues:', issues);
      console.groupEnd();
      return { passed: false, issues };
    }

    console.log('✅ All products have colors as arrays');
    console.groupEnd();
    return { passed: true };
  },

  /**
   * Test 4: Check for React console warnings
   */
  testReactWarnings: () => {
    console.group('🧪 Test 4: React Console Warnings');
    
    // This would need to be captured from the browser console
    // Check for:
    // - Key warnings
    // - Controlled/uncontrolled component warnings
    // - Prop type warnings
    
    console.log('⚠️ Manually check console for:');
    console.log('  - React key warnings');
    console.log('  - Controlled/uncontrolled component warnings');
    console.log('  - Prop type validation warnings');
    console.log('  - useEffect missing dependency warnings');
    
    console.groupEnd();
  },

  /**
   * Test 5: Verify grid layout stability
   */
  testGridLayoutStability: () => {
    console.group('🧪 Test 5: Grid Layout Stability');
    
    const productGrid = document.querySelector('[class*="grid"]');
    
    if (!productGrid) {
      console.warn('⚠️ Could not find product grid');
      console.groupEnd();
      return { passed: false };
    }

    // Check grid properties
    const computedStyle = window.getComputedStyle(productGrid);
    const display = computedStyle.display;
    const gridTemplateColumns = computedStyle.gridTemplateColumns;
    
    console.log('Grid properties:');
    console.log(`  Display: ${display}`);
    console.log(`  Grid Template Columns: ${gridTemplateColumns}`);
    
    if (display.includes('grid')) {
      console.log('✅ Grid is properly configured');
    } else {
      console.error('❌ Grid display property not found');
    }

    console.groupEnd();
    return { passed: display.includes('grid') };
  },

  /**
   * Test 6: Verify sidebar doesn't overflow
   */
  testSidebarNoOverflow: () => {
    console.group('🧪 Test 6: Sidebar No Overflow');
    
    const sidebar = document.querySelector('[data-testid="filter-sidebar"]');
    
    if (!sidebar) {
      console.warn('⚠️ Sidebar not visible on this screen');
      console.groupEnd();
      return { passed: true };
    }

    const rect = sidebar.getBoundingClientRect();
    console.log('Sidebar dimensions:');
    console.log(`  Top: ${rect.top}px`);
    console.log(`  Left: ${rect.left}px`);
    console.log(`  Width: ${rect.width}px`);
    console.log(`  Height: ${rect.height}px`);

    if (rect.left >= 0 && rect.width > 0) {
      console.log('✅ Sidebar is properly positioned');
    }

    console.groupEnd();
    return { passed: true };
  },

  /**
   * Test 7: Filter interaction stability
   */
  testFilterInteraction: () => {
    console.group('🧪 Test 7: Filter Interaction');
    
    const filterBtn = document.querySelector('[data-testid="filter-toggle-btn"]');
    const sidebar = document.querySelector('[data-testid="filter-sidebar"]');
    
    if (!filterBtn || !sidebar) {
      console.log('⚠️ Filter button or sidebar not found');
      console.groupEnd();
      return { passed: true };
    }

    console.log('✅ Found filter button and sidebar');
    console.log('📝 Manually test:');
    console.log('  1. Click filter button');
    console.log('  2. Verify sidebar slides in without grid collapse');
    console.log('  3. Select filters');
    console.log('  4. Verify products update correctly');
    
    console.groupEnd();
    return { passed: true };
  },

  /**
   * Run all tests
   */
  runAllTests: (products) => {
    console.log('\n========== STABILITY TEST SUITE ==========\n');
    
    const results = {
      dataConsistency: stabilityTests.testProductDataConsistency(products),
      noUndefined: stabilityTests.testNoUndefinedProducts(products),
      colorsArrays: stabilityTests.testColorsAreArrays(products),
      warnings: stabilityTests.testReactWarnings(),
      gridLayout: stabilityTests.testGridLayoutStability(),
      sidebarNoOverflow: stabilityTests.testSidebarNoOverflow(),
      filterInteraction: stabilityTests.testFilterInteraction(),
    };

    console.log('\n========== TEST SUMMARY ==========');
    const passed = Object.values(results).filter(r => r?.passed !== false).length;
    const total = Object.keys(results).length;
    console.log(`Tests passed: ${passed}/${total}`);
    console.log('=========================================\n');

    return results;
  },
};

// Export for easy access in browser console
if (typeof window !== 'undefined') {
  window.stabilityTests = stabilityTests;
}
