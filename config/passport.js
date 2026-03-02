const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const User = require("../models/User");
console.log("GOOGLE CLIENT ID FROM SERVER:", process.env.GOOGLE_CLIENT_ID);
passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: "https://oauth-backend-2-fm7v.onrender.com/api/auth/google/callback",
        },
        async (accessToken, refreshToken, profile, done) => {
            try {

                let user = await User.findOne({ googleId: profile.id });

                if (!user) {

                    user = await User.create({
                        googleId: profile.id,
                        name: profile.displayName || "",
                        email: profile.emails?.[0]?.value || "",
                        photo: profile.photos?.[0]?.value || "",
                    });
                } else {

                    let updated = false;

                    if (user.name !== profile.displayName) {
                        user.name = profile.displayName || "";
                        updated = true;
                    }
                    if (user.email !== profile.emails?.[0]?.value) {
                        user.email = profile.emails?.[0]?.value || "";
                        updated = true;
                    }
                    if (user.photo !== profile.photos?.[0]?.value) {
                        user.photo = profile.photos?.[0]?.value || "";
                        updated = true;
                    }

                    if (updated) await user.save();
                }

                return done(null, user);

            } catch (error) {
                console.error("Google Auth Error:", error);
                return done(error, null);
            }
        }
    )
);

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (error) {
        done(error, null);
    }
});