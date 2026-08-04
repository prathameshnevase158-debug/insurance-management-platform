import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const customerLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("=================================");
    console.log("Login Request");
    console.log("Email:", email);
    console.log("Password:", password);

    const user = await prisma.user.findUnique({
      where: {
        email,
      },
      include: {
        customer: true,
      },
    });

    console.log("User Found:", user);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    console.log("User Role:", user.role);

    if (user.role !== "CUSTOMER") {
      return res.status(401).json({
        success: false,
        message: "This account is not a CUSTOMER account",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    console.log("Password Match:", isMatch);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Incorrect Password",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    console.log("Customer Login Success");

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.log("Customer Login Error");
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};