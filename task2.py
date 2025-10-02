# Read input with guidance
print("Enter the number of days N:")
N = int(input())

print("Enter the yields separated by space:")
y = list(map(int, input().split()))

if N == 0:
    print(0)
else:
    # Initialize
    max_current = max_global = y[0]
    length_current = length_global = 1

    # Iterate from the second day
    for i in range(1, N):
        if max_current + y[i] > y[i]:
            max_current += y[i]
            length_current += 1
        else:
            max_current = y[i]
            length_current = 1
        
        if max_current > max_global:
            max_global = max_current
            length_global = length_current
        # If equal, we can ignore as the problem allows any length
        # elif max_current == max_global:
        #     # Example: length_global = length_current  # if you want to update (e.g., for longest)

    print(length_global)