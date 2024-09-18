import winston, { format, createLogger } from "winston";
const {combine, printf, timestamp, metadata, colorize} = format;

const loggerFormat = printf(({ level, message, timestamp, ...metadata }) =>{
  let msg =   `{timestamp: ${timestamp} level: ${level} message: ${message}}`;
  if(metadata){
    Object.keys(metadata).forEach((k) =>{
      if(metadata[k] instanceof Error){
        metadata[k] = metadata[k].stack;
      }
    })
    msg += ' '+JSON.stringify(metadata);
  }
  return msg;
});
const myFormat = printf(({ level, message, timestamp }) => {
  return `${timestamp} [${level}]: ${message}`;
});
const logger = createLogger({
    level: 'info',
    format: combine(
      colorize(),
      timestamp(),
      loggerFormat
    ),
    // defaultMeta: { service: 'user-service' },
    transports: [
      //
      // - Write all logs with importance level of `error` or less to `error.log`
      // - Write all logs with importance level of `info` or less to `combined.log`
      //
     
      new winston.transports.File({ filename: 'error.log', level: 'error' }),
      // new winston.transports.File({ filename: 'combined.log' }),
    ],
  });
  
  //
  // If we're not in production then log to the `console` with the format:
  // `${info.level}: ${info.message} JSON.stringify({ ...rest }) `
  //
  if (process.env.NODE_ENV !== 'production') {
    logger.add(new winston.transports.Console({
      level: 'debug'
    }));
  }

export { logger };