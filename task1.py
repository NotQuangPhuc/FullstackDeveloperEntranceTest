def find_element(arr, target):
    """
    Determines whether a target integer exists in a sorted array.
    Uses binary search for O(log n) time complexity.
    
    Args:
        arr: List of integers in non-decreasing order
        target: Integer to search for
    
    Returns:
        "YES" if target exists, "NO" otherwise
    """
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid = (left + right) // 2
        
        if arr[mid] == target:
            return "YES"
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    
    return "NO"


# Test Cases
def run_tests():
    """Execute test cases and display results"""
    
    test_cases = [
        # (array, target, expected_output, description)
        ([1, 3, 5, 7, 9], 5, "YES", "Target exists in middle"),
        ([1, 3, 5, 7, 9], 1, "YES", "Target at start"),
        ([1, 3, 5, 7, 9], 9, "YES", "Target at end"),
        ([1, 3, 5, 7, 9], 4, "NO", "Target doesn't exist"),
        ([1, 3, 5, 7, 9], 0, "NO", "Target less than all elements"),
        ([1, 3, 5, 7, 9], 10, "NO", "Target greater than all elements"),
        ([5], 5, "YES", "Single element - match"),
        ([5], 3, "NO", "Single element - no match"),
        ([], 5, "NO", "Empty array"),
        ([1, 2, 2, 2, 3], 2, "YES", "Duplicate elements"),
        ([1, 1, 1, 1, 1], 1, "YES", "All same elements - match"),
        ([2, 2, 2, 2, 2], 3, "NO", "All same elements - no match"),
        ([-5, -3, -1, 0, 2, 4], -3, "YES", "Negative numbers"),
        ([-10, -5, 0, 5, 10], 0, "YES", "Mix of negative and positive"),
    ]
    
    print("=" * 70)
    print("FIND ELEMENT TEST RESULTS")
    print("=" * 70)
    
    passed = 0
    failed = 0
    
    for i, (arr, target, expected, description) in enumerate(test_cases, 1):
        result = find_element(arr, target)
        status = "✓ PASS" if result == expected else "✗ FAIL"
        
        if result == expected:
            passed += 1
        else:
            failed += 1
        
        print(f"\nTest {i}: {description}")
        print(f"  Array: {arr}")
        print(f"  Target: {target}")
        print(f"  Expected: {expected}, Got: {result}")
        print(f"  Status: {status}")
    
    print("\n" + "=" * 70)
    print(f"SUMMARY: {passed} passed, {failed} failed out of {len(test_cases)} tests")
    print("=" * 70)


# Unit Test Function (Optional)
def unit_test():
    """
    Automated unit testing function that raises assertions on failure
    """
    assert find_element([1, 3, 5, 7, 9], 5) == "YES", "Test 1 failed"
    assert find_element([1, 3, 5, 7, 9], 1) == "YES", "Test 2 failed"
    assert find_element([1, 3, 5, 7, 9], 9) == "YES", "Test 3 failed"
    assert find_element([1, 3, 5, 7, 9], 4) == "NO", "Test 4 failed"
    assert find_element([1, 3, 5, 7, 9], 0) == "NO", "Test 5 failed"
    assert find_element([1, 3, 5, 7, 9], 10) == "NO", "Test 6 failed"
    assert find_element([5], 5) == "YES", "Test 7 failed"
    assert find_element([5], 3) == "NO", "Test 8 failed"
    assert find_element([], 5) == "NO", "Test 9 failed"
    assert find_element([1, 2, 2, 2, 3], 2) == "YES", "Test 10 failed"
    assert find_element([-5, -3, -1, 0, 2, 4], -3) == "YES", "Test 11 failed"
    
    print("✓ All unit tests passed!")


# Run the tests
if __name__ == "__main__":
    run_tests()
    print("\n")
    unit_test()