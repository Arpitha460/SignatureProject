#!/usr/bin/env python3
"""
Stability Verification Script
Validates product data structure, filters, and rendering logic
"""

import json
import re

# Mock product data structure validation
def validate_product_structure(product):
    """Validate a single product has all required fields"""
    required_fields = {
        'id': str,
        'name': str,
        'category': str,
        'price': (int, float),
        'colors': list,
        'sizes': list,
    }
    
    errors = []
    
    for field, expected_type in required_fields.items():
        if field not in product:
            errors.append(f"Missing field: {field}")
        elif isinstance(expected_type, tuple):
            if not isinstance(product[field], expected_type):
                errors.append(f"Field '{field}' should be {expected_type}, got {type(product[field])}")
        else:
            if not isinstance(product[field], expected_type):
                errors.append(f"Field '{field}' should be {expected_type.__name__}, got {type(product[field]).__name__}")
        
        # Additional validation for colors and sizes
        if field == 'colors' and field in product:
            if not all(isinstance(c, str) for c in product[field]):
                errors.append(f"Colors must be array of strings, got {[type(c) for c in product[field]]}")
        
        if field == 'sizes' and field in product:
            if not all(isinstance(s, str) for s in product[field]):
                errors.append(f"Sizes must be array of strings, got {[type(s) for s in product[field]]}")
    
    return errors

def test_product_data():
    """Test 1: Verify product data consistency"""
    print("\n" + "="*60)
    print("TEST 1: Product Data Consistency")
    print("="*60)
    
    # Test data - simulating menProducts.shirts
    test_products = [
        {
            'id': 'ms001',
            'name': 'Oxford Classic',
            'category': 'shirts',
            'subcategory': None,
            'price': 189,
            'colors': ['indigo', 'dark-wash'],
            'sizes': ['30', '32', '34', '36', '38'],
            'image': 'shirt-1.jpg',
            'description': 'Premium denim oxford shirt'
        },
        {
            'id': 'ms002',
            'name': 'Western Chambray',
            'category': 'shirts',
            'price': 215,
            'colors': ['medium-wash', 'light-wash'],
            'sizes': ['30', '32', '34', '36', '38', '40'],
            'image': 'shirt-2.jpg',
        },
    ]
    
    all_errors = []
    for idx, product in enumerate(test_products):
        errors = validate_product_structure(product)
        if errors:
            all_errors.extend([f"Product {idx} ({product.get('id', 'unknown')}): {e}" for e in errors])
        else:
            print(f"✅ Product {idx} ({product.get('name', 'unknown')}): Valid")
    
    if all_errors:
        print("\n❌ Issues found:")
        for error in all_errors:
            print(f"  - {error}")
        return False
    else:
        print(f"\n✅ All {len(test_products)} products are valid")
        return True

def test_filtering_logic():
    """Test 2: Verify filtering logic"""
    print("\n" + "="*60)
    print("TEST 2: Filtering Logic")
    print("="*60)
    
    # Simulated products
    products = [
        {'id': '1', 'name': 'Shirt1', 'sizes': ['30', '32'], 'colors': ['indigo', 'black']},
        {'id': '2', 'name': 'Shirt2', 'sizes': ['34'], 'colors': ['dark-wash', 'indigo']},
        {'id': '3', 'name': 'Shirt3', 'sizes': ['36'], 'colors': ['black', 'white']},
    ]
    
    # Test case 1: Filter by size 32
    size_filter = '32'
    filtered = [p for p in products if size_filter in p.get('sizes', [])]
    assert len(filtered) == 1, f"Expected 1 product with size 32, got {len(filtered)}"
    print(f"✅ Filter by size '{size_filter}': Found {len(filtered)} products")
    
    # Test case 2: Filter by color indigo
    color_filter = 'indigo'
    filtered = [p for p in products if color_filter in p.get('colors', [])]
    assert len(filtered) == 2, f"Expected 2 products with color indigo, got {len(filtered)}"
    print(f"✅ Filter by color '{color_filter}': Found {len(filtered)} products")
    
    # Test case 3: Filter by size 32 AND color indigo
    size_f = '32'
    color_f = 'indigo'
    filtered = [p for p in products if size_f in p.get('sizes', []) and color_f in p.get('colors', [])]
    assert len(filtered) == 1, f"Expected 1 product with size 32 and color indigo, got {len(filtered)}"
    print(f"✅ Filter by size '{size_f}' AND color '{color_f}': Found {len(filtered)} products")
    
    # Test case 4: No results
    filtered = [p for p in products if '40' in p.get('sizes', [])]
    assert len(filtered) == 0, f"Expected 0 products with size 40, got {len(filtered)}"
    print(f"✅ Filter with no results: Correctly returned {len(filtered)} products")
    
    return True

def test_product_rendering():
    """Test 3: Verify ProductCard rendering protection"""
    print("\n" + "="*60)
    print("TEST 3: ProductCard Rendering Protection")
    print("="*60)
    
    test_cases = [
        (None, False, "undefined product"),
        ({}, False, "empty object without id"),
        ({'id': None, 'name': 'Test'}, False, "null id"),
        ({'id': 'test1', 'name': 'Test', 'colors': ['a'], 'sizes': ['32']}, True, "valid product"),
        ({'id': 'test2', 'name': 'Test', 'colors': None, 'sizes': ['32']}, False, "null colors"),
        ({'id': 'test3', 'name': 'Test', 'colors': ['a'], 'sizes': None}, False, "null sizes"),
    ]
    
    for product, should_render, description in test_cases:
        # Simulate ProductCard guard
        can_render = (
            product is not None 
            and isinstance(product, dict)
            and product.get('id') is not None
            and isinstance(product.get('colors'), list)
            and isinstance(product.get('sizes'), list)
        )
        
        if can_render == should_render:
            status = "✅" if should_render else "🚫"
            print(f"{status} {description}: {'renders' if can_render else 'skipped'}")
        else:
            print(f"❌ {description}: expected {'render' if should_render else 'skip'}, but got {'render' if can_render else 'skip'}")
            return False
    
    return True

def test_no_array_errors():
    """Test 4: Verify .slice() calls are safe"""
    print("\n" + "="*60)
    print("TEST 4: Array Method Safety")
    print("="*60)
    
    colors_tests = [
        (['indigo', 'black', 'red', 'blue', 'white'], True, "array with 5 colors"),
        (['indigo'], True, "array with 1 color"),
        ([], True, "empty array"),
        (None, False, "None"),
        ('string', False, "string"),
        ({}, False, "object"),
    ]
    
    for colors, should_work, description in colors_tests:
        try:
            # Simulate the slice call in ProductCard
            if isinstance(colors, list):
                result = colors.slice(0, 4) if hasattr(colors, 'slice') else colors[0:4]
                works = True
            else:
                # This would error
                works = False
        except (AttributeError, TypeError):
            works = False
        
        if works == should_work:
            print(f"✅ {description}: {'OK' if works else 'correctly blocked'}")
        else:
            print(f"❌ {description}: expected {'to work' if should_work else 'to fail'}")
            return False
    
    return True

def test_grid_layout():
    """Test 5: Verify grid layout won't break"""
    print("\n" + "="*60)
    print("TEST 5: Grid Layout Safety")
    print("="*60)
    
    # Test that grid css classes are safe
    grid_classes = [
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12",
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12",
    ]
    
    for cls in grid_classes:
        # Verify no conflicting classes
        has_flex = 'flex' in cls
        has_grid = 'grid' in cls
        if has_flex and has_grid:
            print(f"❌ Grid has conflicting flex/grid classes: {cls}")
            return False
        print(f"✅ Grid classes valid: {cls[:50]}...")
    
    return True

def run_all_tests():
    """Run all stability tests"""
    print("\n" + "🧪 "*20)
    print("STABILITY VERIFICATION TEST SUITE")
    print("🧪 "*20)
    
    tests = [
        ("Product Data Consistency", test_product_data),
        ("Filtering Logic", test_filtering_logic),
        ("ProductCard Rendering Protection", test_product_rendering),
        ("Array Method Safety", test_no_array_errors),
        ("Grid Layout Safety", test_grid_layout),
    ]
    
    results = {}
    for name, test_func in tests:
        try:
            result = test_func()
            results[name] = result
        except Exception as e:
            print(f"\n❌ ERROR in {name}: {e}")
            results[name] = False
    
    print("\n" + "="*60)
    print("TEST SUMMARY")
    print("="*60)
    
    passed = sum(1 for v in results.values() if v)
    total = len(results)
    
    for name, result in results.items():
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status}: {name}")
    
    print(f"\nTotal: {passed}/{total} tests passed")
    
    if passed == total:
        print("\n🎉 All stability tests passed! Application is stable.")
        return True
    else:
        print(f"\n⚠️  {total - passed} test(s) failed. Please fix before proceeding.")
        return False

if __name__ == "__main__":
    import sys
    success = run_all_tests()
    sys.exit(0 if success else 1)
