import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";

export const customerRegister = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      phone,
      address,
      dob,
    } = req.body;

    const existingUser = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: "CUSTOMER",

        customer: {
          create: {
            phone,
            address,
            dob: dob ? new Date(dob) : null,
          },
        },
      },
    });

    res.status(201).json({
      success: true,
      message: "Customer Registered Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};