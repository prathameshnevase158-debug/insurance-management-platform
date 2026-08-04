import prisma from "../config/prisma.js";
import { validationResult } from "express-validator";

// ======================
// CREATE EMPLOYEE
// ======================

export const createEmployee = async (req, res) => {
  try {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const {
      fullName,
      email,
      phone,
      departmentId,
      designation,
      salary,
      joiningDate,
      address,
      status,
    } = req.body;

    const existingEmployee = await prisma.employee.findFirst({
      where: {
        OR: [
          { email },
          { phone },
        ],
      },
    });

    if (existingEmployee) {
      return res.status(400).json({
        success: false,
        message: "Employee already exists",
      });
    }

    const employee = await prisma.employee.create({
      data: {
        fullName,
        email,
        phone,
        departmentId: Number(departmentId),
        designation,
        salary: Number(salary),
        joiningDate: new Date(joiningDate),
        address,
        status,
      },
    });

    res.status(201).json({
      success: true,
      message: "Employee Added Successfully",
      employee,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ======================
// GET ALL EMPLOYEES
// ======================

export const getEmployees = async (req, res) => {

  try {

    const search = req.query.search || "";

    const employees = await prisma.employee.findMany({

      where: {

        OR: [

          {
            fullName: {
              contains: search,
              mode: "insensitive",
            },
          },

          {
            email: {
              contains: search,
              mode: "insensitive",
            },
          },

          {
            designation: {
              contains: search,
              mode: "insensitive",
            },
          },

        ],

      },

      include: {
        department: true,
      },

      orderBy: {
        id: "desc",
      },

    });

    res.status(200).json({
      success: true,
      count: employees.length,
      employees,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};

// ======================
// GET SINGLE EMPLOYEE
// ======================

export const getEmployeeById = async (req, res) => {

  try {

    const { id } = req.params;

    const employee = await prisma.employee.findUnique({

      where: {
        id: Number(id),
      },

      include: {
        department: true,
      },

    });

    if (!employee) {

      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });

    }

    res.status(200).json({
      success: true,
      employee,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};

// ======================
// UPDATE EMPLOYEE
// ======================

export const updateEmployee = async (req, res) => {

  try {

    const { id } = req.params;

    const {
      fullName,
      email,
      phone,
      departmentId,
      designation,
      salary,
      joiningDate,
      address,
      status,
    } = req.body;

    const employee = await prisma.employee.findUnique({

      where: {
        id: Number(id),
      },

    });

    if (!employee) {

      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });

    }

    const updatedEmployee = await prisma.employee.update({

      where: {
        id: Number(id),
      },

      data: {

        fullName,

        email,

        phone,

        departmentId: Number(departmentId),

        designation,

        salary: Number(salary),

        joiningDate: new Date(joiningDate),

        address,

        status,

      },

    });

    res.status(200).json({

      success: true,

      message: "Employee Updated Successfully",

      employee: updatedEmployee,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};

// ======================
// DELETE EMPLOYEE
// ======================

export const deleteEmployee = async (req, res) => {

  try {

    const { id } = req.params;

    const employee = await prisma.employee.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    await prisma.employee.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      success: true,
      message: "Employee Deleted Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};

// ======================
// GET DEPARTMENTS
// ======================

export const getDepartments = async (req, res) => {

  try {

    const departments = await prisma.department.findMany({

      orderBy: {
        name: "asc",
      },

    });

    res.status(200).json({
      success: true,
      departments,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};

// ======================
// CREATE DEPARTMENT
// ======================

export const createDepartment = async (req, res) => {

  try {

    const { name, description } = req.body;

    const exists = await prisma.department.findUnique({
      where: {
        name,
      },
    });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "Department already exists",
      });
    }

    const department = await prisma.department.create({
      data: {
        name,
        description,
      },
    });

    res.status(201).json({
      success: true,
      message: "Department Created Successfully",
      department,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};