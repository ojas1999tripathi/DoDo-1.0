// src/config/passport.js
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const User = require("../models/User");

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = (profile.emails && profile.emails[0] && profile.emails[0].value) || null;
        // Try find by googleId first, otherwise by email
        let user = await User.findOne({ googleId: profile.id });
        if (!user && email) user = await User.findOne({ email });

        if (user) {
          // Update profile fields if changed
          user.googleId = user.googleId || profile.id;
          user.name = profile.displayName || user.name;
          user.avatar = (profile.photos && profile.photos[0] && profile.photos[0].value) || user.avatar;
          // if the email matches ADMIN_EMAIL and user is not admin, upgrade
          if (email === process.env.ADMIN_EMAIL) {
            user.role = "admin";
            user.approved = true;
          }
          await user.save();
          return done(null, user);
        }

        // create new user
        const role = email === process.env.ADMIN_EMAIL ? "admin" : "user";
        const approved = email === process.env.ADMIN_EMAIL;
        user = new User({
          googleId: profile.id,
          email,
          name: profile.displayName,
          avatar: (profile.photos && profile.photos[0] && profile.photos[0].value) || "",
          role,
          approved
        });
        await user.save();
        return done(null, user);
      } catch (err) {
        console.error("Passport GoogleStrategy error:", err);
        return done(err, null);
      }
    }
  )
);

// For completeness (passport sessions if used)
passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
  try {
    const u = await User.findById(id);
    done(null, u);
  } catch (err) {
    done(err, null);
  }
});
