
import express from "express";
import { registerUser, loginUser } from "../controllers/authcontroller.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;

/*
import express from "express";
import { registerUser, loginUser, marcarPrimerIngreso } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

// Nueva ruta para marcar primer ingreso
router.put("/marcar-primer-ingreso/:id", marcarPrimerIngreso);

export default router;
*/