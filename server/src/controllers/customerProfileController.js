import prisma from "../config/prisma.js";

import bcrypt from "bcryptjs";

// ================= GET MY PROFILE =================

export const getMyProfile = async (req, res) => {

  try {

    const customer = await prisma.customer.findUnique({

      where: {
        userId: req.user.id,
      },

      include: {
        user: true,
      },

    });

    if (!customer) {

      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });

    }

    res.status(200).json({

      success: true,
      customer,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,
      message: "Server Error",

    });

  }

};

// ================= UPDATE MY PROFILE =================

export const updateMyProfile = async (req, res) => {

  try {

    const { phone, address, dob } = req.body;

    const customer = await prisma.customer.findUnique({

      where: {
        userId: req.user.id,
      },

    });

    if (!customer) {

      return res.status(404).json({

        success: false,
        message: "Customer not found",

      });

    }

    const updatedCustomer = await prisma.customer.update({

      where: {
        id: customer.id,
      },

      data: {

        phone,
        address,

        dob: dob
          ? new Date(dob)
          : customer.dob,

      },

      include: {
        user: true,
      },

    });

    res.status(200).json({

      success: true,
      message: "Profile Updated Successfully",
      customer: updatedCustomer,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,
      message: "Server Error",

    });

  }

};

// ================= CHANGE PASSWORD =================

export const changePassword = async (req, res) => {

  try {

    const {
      currentPassword,
      newPassword,
    } = req.body;

    const customer = await prisma.customer.findUnique({

      where: {
        userId: req.user.id,
      },

      include: {
        user: true,
      },

    });

    if (!customer) {

      return res.status(404).json({

        success: false,
        message: "Customer not found",

      });

    }

    const isMatch = await bcrypt.compare(
      currentPassword,
      customer.user.password
    );

    if (!isMatch) {

      return res.status(400).json({

        success: false,
        message: "Current Password is Incorrect",

      });

    }

    const hashedPassword = await bcrypt.hash(
      newPassword,
      10
    );

    await prisma.user.update({

      where: {
        id: customer.user.id,
      },

      data: {
        password: hashedPassword,
      },

    });

    res.status(200).json({

      success: true,
      message: "Password Changed Successfully",

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,
      message: "Server Error",

    });

  }

};