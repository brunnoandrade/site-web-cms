import pino from 'pino'
import pretty from 'pino-pretty'

/** Progress output of the CLI scripts (stdout). Never pass credentials or tokens to it. */
const out = pino(
  { base: undefined, timestamp: false },
  pretty({
    sync: true,
    destination: 1,
    colorize: false,
    ignore: 'pid,hostname,time,level',
    messageFormat: '{msg}',
    hideObject: true,
  }),
)

export const print = (message: string): void => {
  out.info(message)
}
