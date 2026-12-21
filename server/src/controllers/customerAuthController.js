import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const customerLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

 
    const user = await prisma.user.findUnique({
      where: {
        email,
      },
      include: {
        customer: true,
      },
    });

  

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }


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
   console.error("Customer login failed:", error.message);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};