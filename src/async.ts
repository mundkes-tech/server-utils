export const safe = <T extends (...args: any[]) => any>(fn: T) => {
  return async (...args: Parameters<T>) => {
    try {
      return await fn(...args)
    } catch (err) {
      console.error(err)
      throw err
    }
  }
}
