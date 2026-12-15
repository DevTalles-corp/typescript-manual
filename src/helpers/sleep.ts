/**
 * sleep()
 *
 * Devuelve una promesa que se resuelve después de `ms` milisegundos.
 * Útil para simular esperas con async/await.
 *
 * @example
 * await sleep(1000); // espera 1 segundo
 */
export const sleep = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));
