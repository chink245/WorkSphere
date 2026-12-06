import { Router, Response } from "express";
import {
  authenticate,
  AuthRequest,
} from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";

const router = Router();

// Get logged-in user's information
router.get("/me", authenticate, (req: AuthRequest, res: Response) => {
  return res.status(200).json({
    success: true,
    user: req.user,
  });
});

// Admin-only route
router.get(
  "/admin",
  authenticate,
  authorize("ADMIN"),
  (req, res) => {
    return res.status(200).json({
      success: true,
      message: "Admin access granted",
    });
  }
);

export default router;