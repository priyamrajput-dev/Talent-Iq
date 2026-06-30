import User from "../models/User.js";
import { clerkClient } from "@clerk/express";
import { upsertStreamUser } from "../lib/stream.js";

export const protectRoute = async (req, res, next) => {
  try {
    if (!req.auth || !req.auth.userId) {
      return res.status(401).json({ message: "Unauthorized - invalid token" });
    }

    const clerkId = req.auth.userId;

    // find user in db by clerk ID
    let user = await User.findOne({ clerkId });

    if (!user) {
      // In local development, webhooks might not fire. 
      // Fallback: fetch user from Clerk API and sync them locally.
      try {
        const clerkUser = await clerkClient.users.getUser(clerkId);
        
        const email = clerkUser.emailAddresses[0]?.emailAddress;
        const name = `${clerkUser.firstName || ""} ${clerkUser.lastName || ""}`.trim() || email;
        const profileImage = clerkUser.imageUrl;

        user = await User.create({
          clerkId,
          email,
          name,
          profileImage,
        });

        await upsertStreamUser({
          id: clerkId,
          name: name,
          image: profileImage,
        });
      } catch (syncError) {
        console.error("Error syncing user on the fly", syncError);
        return res.status(404).json({ message: "User not found" });
      }
    }

    // attach user to req
    req.user = user;

    next();
  } catch (error) {
    console.error("Error in protectRoute middleware", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
