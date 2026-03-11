arr = ['a', 'ab', 'abc', 'cd', 'def', 'gh']

length = []
for s in arr:
    length.append(len(s))

frequency = {}
for l in length:
    if l in frequency:
        frequency[l] += 1
    else:
        frequency[l] = 1

max_count = 0
most_length = 0
for k in frequency:
    if frequency[k] > max_count:
        max_count = frequency[k]
        most_length = k

result = []
for s in arr:
    if len(s) == most_length:
        result.append(s)
print(result)    