/** Progress output of the CLI scripts (stdout). Never pass credentials or tokens to it. */
export const print = (message: string): void => {
  process.stdout.write(`${message}\n`)
}
