import prisma from "../config/prisma.js";

// ================= ADD DEPARTMENT =================

export const createDepartment = async (req, res) => {
  try {

    const { name, description } = req.body;

    const existing = await prisma.department.findUnique({
      where: {
        name,
      },
    });

    if (existing) {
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

// ================= GET ALL DEPARTMENTS =================

export const getDepartments = async (req, res) => {
  try {

    const departments = await prisma.department.findMany({

      include: {
        employees: true,
      },

      orderBy: {
        id: "desc",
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

// ================= DELETE DEPARTMENT =================

export const deleteDepartment = async (req, res) => {
  try {

    const { id } = req.params;

    const employeeCount = await prisma.employee.count({
      where: {
        departmentId: Number(id),
      },
    });

    if (employeeCount > 0) {
      return res.status(400).json({
        success: false,
        message: "Department contains employees. Delete employees first.",
      });
    }

    await prisma.department.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      success: true,
      message: "Department Deleted Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};