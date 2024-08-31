import { ExtractJwt, Strategy } from "passport-jwt";
import passport from "passport";
import db from "./models/indexEs6.js";
const { sequelize, User } = await db;

const opts = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: "secret",
};

passport.use(
  new Strategy(opts, async (payload, done) => {
    try {
      // const user = User.findById(payload.id);
      if (user) return done(null, user);
    } catch (error) {
      return done(error);
    }
  })
);