import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";
import { validationResult } from "express-validator";

// ================= CREATE CUSTOMER =================

export const createCustomer = async (req, res) => {
  try {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const {
      name,
      email,
      password,
      phone,
      address,
      dob,
      createdAt,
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

    const customer = await prisma.user.create({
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
    createdAt: createdAt
      ? new Date(createdAt)
      : new Date(),
  },
},
      },

      include: {
        customer: true,
      },
    });

    res.status(201).json({
      success: true,
      message: "Customer Created Successfully",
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

// ================= GET ALL CUSTOMERS =================

export const getCustomers = async (req, res) => {
  try {

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const search = req.query.search || "";

    const skip = (page - 1) * limit;

    const whereCondition = {
      role: "CUSTOMER",

      name: {
        contains: search,
        mode: "insensitive",
      },
    };

    const totalCustomers = await prisma.user.count({
      where: whereCondition,
    });

    
const customers = await prisma.user.findMany({
  where: whereCondition,
  select: {
    id: true,
    name: true,
    email: true,
    role: true,
    customer: true,
  },
  orderBy: {
    id: "desc",
  },
  skip,
  take: limit,
});


    res.status(200).json({

      success: true,

      currentPage: page,

      totalPages: Math.ceil(totalCustomers / limit),

      totalRecords: totalCustomers,

      count: customers.length,

      customers,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

export const getCustomerById = async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await prisma.user.findFirst({
      where: {
        id: Number(id),
        role: "CUSTOMER",
      },
      include: {
        customer: true,
      },
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    const { password, ...customerData } = customer;

    res.status(200).json({
      success: true,
      customer: customerData,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};


export const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      phone,
      address,
      dob,
    } = req.body;

    const user = await prisma.user.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        customer: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    await prisma.user.update({
      where: {
        id: Number(id),
      },
      data: {
        name,
      },
    });

    await prisma.customer.update({
      where: {
        userId: Number(id),
      },
      data: {
        phone,
        address,
        dob: dob ? new Date(dob) : null,
      },
    });

    res.status(200).json({
      success: true,
      message: "Customer Updated Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};


export const deleteCustomer = async (req, res) => {

  try {

    const { id } = req.params;

    const customer = await prisma.user.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!customer) {

      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });

    }

    await prisma.user.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      success: true,
      message: "Customer Deleted Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};

// ================= CUSTOMER HISTORY =================

export const getCustomerHistory = async (req, res) => {

  try {

    const { id } = req.params;

    const customer = await prisma.customer.findFirst({

      where: {
        userId: Number(id),
      },

      include: {

user: {
  select: {
    id: true,
    name: true,
    email: true,
    role: true,
  },
},
        policies: {

          include: {
            claims: true,
            payments: true,
          },
          orderBy: {
            id: "desc",
          },

        },

        documents: {
          orderBy: {
            id: "desc",
          },
        },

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

export const getCustomerGrowth = async (req, res) => {
  try {
    const customers = await prisma.customer.findMany({
      select: {
        createdAt: true,
      },
    });

    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const growth = months.map((month) => ({
      month,
      customers: 0,
    }));

    customers.forEach((customer) => {
      const index = new Date(customer.createdAt).getMonth();
      growth[index].customers++;
    });

    res.json({
      success: true,
      growth,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};