function steamrollArray(arr) {
  const result = [];

  function flatten(element) {
    if (Array.isArray(element)) {
      for (let item of element) {
        flatten(item);
      }
    } else {
      result.push(element);
    }
  }

  flatten(arr);
  return result;
}

console.log(steamrollArray([[["a"]], [["b"]]]));

console.log(steamrollArray([1, [2], [3, [[4]]]]));

console.log(steamrollArray([1, [], [3, [[4]]]]));

console.log(steamrollArray([1, {}, [3, [[4]]]]));
