import { Router, Response } from "express";
import { requireAuth, AuthenticatedRequest } from "../middleware/authMiddleware.js";
import { UserModel } from "../models/User.js";
import { catchAsync } from "../utils/catchAsync.js";

const router = Router();

router.post(
  "/sync",
  requireAuth as any,
  catchAsync(async (req: AuthenticatedRequest, res: Response) => {
    const { uid, email, name, photoUrl } = req.user!;

    let user = await UserModel.findOne({ uid });

    if (!user) {
      user = await UserModel.create({
        uid,
        name,
        email,
        photoUrl,
        lastLoginAt: new Date(),
      });
      console.log(`Created new user in MongoDB: ${email} (${uid})`);
    } else {
      // Update fields if changed, and set last login
      user.name = name;
      user.photoUrl = photoUrl;
      user.lastLoginAt = new Date();
      await user.save();
      console.log(`Updated last login for user: ${email} (${uid})`);
    }

    res.status(200).json({
      success: true,
      user: {
        uid: user.uid,
        name: user.name,
        email: user.email,
        photoUrl: user.photoUrl,
        createdAt: (user as any).createdAt,
        lastLoginAt: user.lastLoginAt,
      },
    });
  })
);

export default router;
