/**
 * Log decorator - logs method calls with arguments and return values
 * Supports both sync and async methods
 */
export function Log<This, Args extends unknown[], Return>(
  originalMethod: (this: This, ...args: Args) => Return,
  context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => Return>
): (this: This, ...args: Args) => Return {
  const methodName = String(context.name);

  return function (this: This, ...args: Args): Return {
    console.log(`[LOG] Calling ${methodName} with arguments:`, args);
    const result = originalMethod.apply(this, args);

    // Handle async methods
    if (result instanceof Promise) {
      return result.then((value) => {
        console.log(`[LOG] ${methodName} returned:`, value);
        return value;
      }) as Return;
    }

    console.log(`[LOG] ${methodName} returned:`, result);
    return result;
  };
}
