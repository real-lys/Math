/*
  * Find the root of a function using binary search
  * time complexity: O(log(epsilon))
  * @param {function} f - the function to find the root of
  * @param {number} epsilon - the desired accuracy of the root
  * @param {array} range - [a, b] - the range of values to search in
  * @return {number} the root of the function within the given range and accuracy
 */
function binary_search(f, epsilon, range) {
  let [a, b] = range;
  let c, fa, fb, fc;
    while (Math.abs(b - a) >= epsilon) {
    c = 0.5 * (a + b);
    fa = f(a);
    fb = f(b)
    fc = f(c);
    if (fa * fc < 0) b = c;
    if (fc * fb < 0) a = c;
    if (Math.abs(fc) < epsilon) return c;
  }
  return c;
}

/*
  * Find the root of a function using Newton's method
  * time complexity: O(log(epsilon))
  * formula: X_n+1 = X_n - f(X_n) / f'(X_n)
  * @param {function} f - the function to find the root of
  * @param {number} epsilon - the desired accuracy of the root
  * @param {number} x0 - the initial guess for the root
  * @return {number} the root of the function within the given range and accuracy
 */
function newton_iteration(f, epsilon, x0) {
  const derivative_f = derivative(f);
  let x = x0;
  do {
    x = x - f(x) / derivative_f(x);
  } while(Math.abs(f(x)) >= epsilon);
  return x;
}

// helper function to calculate the numerical derivative of a function
function derivative(f) {
  const h = 1e-6;
  return x => (f(x + h) - f(x - h)) / (2 * h);
}

/*
  * Find the root of a function using the secant method
  * time complexity: O(log(epsilon))
  * formula: X_n+1 = X_n - f(X_n) * (X_n - X_{n-1}) / (f(X_n) - f(X_{n-1}))
  * @param {function} f - the function to find the root of
  * @param {number} epsilon - the desired accuracy of the root
  * @param {number} x0 - the first guess for the root
  * @param {number} x1 - the second guess for the root
  * @return {number} the root of the function within the given range and accuracy
*/
function secant_method(f, epsilon, x0, x1) {
  let x2 = 0;
  do {
    x2 = x1 - f(x1) * (x1 - x0) / (f(x1) - f(x0));
    [x0, x1] = [x1, x2];
  } while(Math.abs(f(x2)) >= epsilon);
  return x2;
}




// examples
let f = (x) => Math.exp(x) - 8;
let epsilon = 1e-12;
let range = [-3, +3];

// the root of e^x-8 is ln(8) - 2.0794415416798357
console.log(newton_iteration(f, epsilon, 8))
console.log(binary_search(f, epsilon, range))
console.log(secant_method(f, epsilon, ...range))

