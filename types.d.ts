declare namespace Express {
    export interface Request {
       user?: object
       session?: object
       resource?: any,
       language?: string
    }
  }