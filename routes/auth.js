const router = require("express").Router();
const passport = require("passport");


router.get(
    "/google",
    passport.authenticate("google", {
        scope: ["profile", "email"],
        prompt: "select_account", 
    })
);

router.get(
    "/google/callback",
    passport.authenticate("google", {
        failureRedirect: "http://localhost:5173/login",
        session: true,
    }),
    (req, res) => {
        console.log("User after login:", req.user);
        // Redirect to frontend dashboard
        res.redirect("http://localhost:5173/dashboard");
    }
);

router.get("/logout", (req, res) => {
    req.logout(err => {
        if (err) {
            console.log("Logout error:", err);
            return res.status(500).send("Logout failed");
        }

        req.session.destroy(err => {
            if (err) {
                console.log("Session destroy error:", err);
                return res.status(500).send("Logout failed");
            }

            res.clearCookie("connect.sid", { path: "/", httpOnly: true, sameSite: "lax" });

            res.redirect("http://localhost:5173/login");
        });
    });
});

module.exports = router;