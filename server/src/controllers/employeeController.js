
import prisma from "../config/prisma.js";
import { validationResult } from "express-validator";
import bcrypt from "bcryptjs";
import { randomBytes } from "crypto";

// CREATE EMPLOYEE + AGENT LOGIN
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

    const normalizedEmail = String(email || "").trim().toLowerCase();
    const normalizedPhone = String(phone || "").trim();

    if (
      !fullName?.trim() ||
      !normalizedEmail ||
      !normalizedPhone ||
      !departmentId ||
      !designation?.trim() ||
      salary === undefined ||
      !joiningDate
    ) {
      return res.status(400).json({
        success: false,
        message: "All required employee fields must be provided",
      });
    }

    const parsedDepartmentId = Number(departmentId);
    const parsedSalary = Number(salary);
    const parsedJoiningDate = new Date(joiningDate);

    if (
      !Number.isInteger(parsedDepartmentId) ||
      !Number.isFinite(parsedSalary) ||
      parsedSalary < 0 ||
      Number.isNaN(parsedJoiningDate.getTime())
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid department, salary or joining date",
      });
    }

    const [existingEmployee, existingUser, department] =
      await Promise.all([
        prisma.employee.findFirst({
          where: {
            OR: [
              { email: normalizedEmail },
              { phone: normalizedPhone },
            ],
          },
        }),
        prisma.user.findUnique({
          where: { email: normalizedEmail },
        }),
        prisma.department.findUnique({
          where: { id: parsedDepartmentId },
        }),
      ]);

    if (existingEmployee || existingUser) {
      return res.status(409).json({
        success: false,
        message: "Employee email or phone already exists",
      });
    }

    if (!department) {
      return res.status(400).json({
        success: false,
        message: "Department not found",
      });
    }

    // Generate secure temporary password.
    const temporaryPassword = randomBytes(12).toString("base64url");
    const hashedPassword = await bcrypt.hash(temporaryPassword, 12);

    const employee = await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          name: fullName.trim(),
          email: normalizedEmail,
          password: hashedPassword,
          role: "AGENT",
        },
      });

      return tx.employee.create({
        data: {
          fullName: fullName.trim(),
          email: normalizedEmail,
          phone: normalizedPhone,
          departmentId: parsedDepartmentId,
          designation: designation.trim(),
          salary: parsedSalary,
          joiningDate: parsedJoiningDate,
          address: address || null,
          status: status || "ACTIVE",
          userId: user.id,
        },
        include: {
          department: true,
        },
      });
    });

    return res.status(201).json({
      success: true,
      message: "Employee and Agent login created successfully",
      employee,
      agentLogin: {
        email: normalizedEmail,
        temporaryPassword,
        message: "Share this temporary password securely. It is shown only once.",
      },
    });
  } catch (error) {
    console.error("Employee creation failed:", error.message);

    return res.status(error.code === "P2002" ? 409 : 500).json({
      success: false,
      message:
        error.code === "P2002"
          ? "Email or phone already exists"
          : "Unable to create employee",
    });
  }
};

// GET ALL EMPLOYEES
export const getEmployees = async (req, res) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));
    const search = String(req.query.search || "").trim();

    const where = search
      ? {
          OR: [
            { fullName: { contains: search, mode: "insensitive" } },
            { email: { contains: search, mode: "insensitive" } },
            { designation: { contains: search, mode: "insensitive" } },
          ],
        }
      : {};

    const [totalRecords, employees] = await Promise.all([
      prisma.employee.count({ where }),
      prisma.employee.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        include: {
          department: true,
          user: {
            select: {
              id: true,
              email: true,
              role: true,
            },
          },
        },
        orderBy: { id: "desc" },
      }),
    ]);

    return res.json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(totalRecords / limit),
      totalRecords,
      count: employees.length,
      employees,
    });
  } catch (error) {
    console.error("Employees fetch failed:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to load employees",
    });
  }
};

// GET SINGLE EMPLOYEE
export const getEmployeeById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid employee ID",
      });
    }

    const employee = await prisma.employee.findUnique({
      where: { id },
      include: {
        department: true,
        user: {
          select: {
            id: true,
            email: true,
            role: true,
          },
        },
      },
    });

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    return res.status(200).json({
      success: true,
      employee,
    });
  } catch (error) {
    console.error("Employee fetch failed:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to load employee",
    });
  }
};

// UPDATE EMPLOYEE + LINKED AGENT
export const updateEmployee = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid employee ID",
      });
    }

    const employee = await prisma.employee.findUnique({
      where: { id },
    });

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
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

    const normalizedEmail =
      email !== undefined
        ? String(email).trim().toLowerCase()
        : employee.email;

    const normalizedPhone =
      phone !== undefined
        ? String(phone).trim()
        : employee.phone;

    const parsedDepartmentId =
      departmentId !== undefined
        ? Number(departmentId)
        : employee.departmentId;

    const parsedSalary =
      salary !== undefined ? Number(salary) : employee.salary;

    const parsedJoiningDate =
      joiningDate !== undefined
        ? new Date(joiningDate)
        : employee.joiningDate;

    if (
      !Number.isInteger(parsedDepartmentId) ||
      !Number.isFinite(parsedSalary) ||
      parsedSalary < 0 ||
      Number.isNaN(parsedJoiningDate.getTime())
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid employee details",
      });
    }

    const [emailConflict, phoneConflict, department] =
      await Promise.all([
        prisma.employee.findFirst({
          where: {
            email: normalizedEmail,
            NOT: { id },
          },
        }),
        prisma.employee.findFirst({
          where: {
            phone: normalizedPhone,
            NOT: { id },
          },
        }),
        prisma.department.findUnique({
          where: { id: parsedDepartmentId },
        }),
      ]);

    if (emailConflict || phoneConflict) {
      return res.status(409).json({
        success: false,
        message: "Email or phone already belongs to another employee",
      });
    }

    if (!department) {
      return res.status(400).json({
        success: false,
        message: "Department not found",
      });
    }

    const linkedUser = employee.userId
      ? await prisma.user.findUnique({
          where: { id: employee.userId },
        })
      : null;

    const userEmailConflict = linkedUser
      ? await prisma.user.findFirst({
          where: {
            email: normalizedEmail,
            NOT: { id: linkedUser.id },
          },
        })
      : await prisma.user.findUnique({
          where: { email: normalizedEmail },
        });

    if (userEmailConflict) {
      return res.status(409).json({
        success: false,
        message: "Email already belongs to another login account",
      });
    }

    const updatedEmployee = await prisma.$transaction(async (tx) => {
      const updated = await tx.employee.update({
        where: { id },
        data: {
          fullName:
            fullName !== undefined ? fullName.trim() : employee.fullName,
          email: normalizedEmail,
          phone: normalizedPhone,
          departmentId: parsedDepartmentId,
          designation:
            designation !== undefined
              ? designation.trim()
              : employee.designation,
          salary: parsedSalary,
          joiningDate: parsedJoiningDate,
          address: address !== undefined ? address : employee.address,
          status: status !== undefined ? status : employee.status,
        },
        include: {
          department: true,
        },
      });

      if (linkedUser) {
        await tx.user.update({
          where: { id: linkedUser.id },
          data: {
            name: updated.fullName,
            email: normalizedEmail,
          },
        });
      }

      return updated;
    });

    return res.status(200).json({
      success: true,
      message: "Employee Updated Successfully",
      employee: updatedEmployee,
    });
  } catch (error) {
    console.error("Employee update failed:", error.message);

    return res.status(error.code === "P2002" ? 409 : 500).json({
      success: false,
      message:
        error.code === "P2002"
          ? "Email or phone already exists"
          : "Unable to update employee",
    });
  }
};

// DELETE EMPLOYEE + LINKED AGENT LOGIN
export const deleteEmployee = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid employee ID",
      });
    }

    const employee = await prisma.employee.findUnique({
      where: { id },
    });

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    await prisma.$transaction(async (tx) => {
      await tx.employee.delete({
        where: { id },
      });

      if (employee.userId) {
        await tx.user.deleteMany({
          where: {
            id: employee.userId,
            role: "AGENT",
          },
        });
      }
    });

    return res.status(200).json({
      success: true,
      message: "Employee and linked Agent login deleted successfully",
    });
  } catch (error) {
    console.error("Employee deletion failed:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to delete employee",
    });
  }
};

// GET DEPARTMENTS
export const getDepartments = async (req, res) => {
  try {
    const departments = await prisma.department.findMany({
      orderBy: { name: "asc" },
    });

    return res.status(200).json({
      success: true,
      departments,
    });
  } catch (error) {
    console.error("Departments fetch failed:", error.message);
    return res.status(500).json({
      success: false,
      message: "Unable to load departments",
    });
  }
};

// CREATE DEPARTMENT
export const createDepartment = async (req, res) => {
  try {
    const { name, description } = req.body;
    const normalizedName = String(name || "").trim();

    if (!normalizedName) {
      return res.status(400).json({
        success: false,
        message: "Department name is required",
      });
    }

    const exists = await prisma.department.findUnique({
      where: { name: normalizedName },
    });

    if (exists) {
      return res.status(409).json({
        success: false,
        message: "Department already exists",
      });
    }

    const department = await prisma.department.create({
      data: {
        name: normalizedName,
        description: description || null,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Department Created Successfully",
      department,
    });
  } catch (error) {
    console.error("Department creation failed:", error.message);

    return res.status(error.code === "P2002" ? 409 : 500).json({
      success: false,
      message:
        error.code === "P2002"
          ? "Department already exists"
          : "Unable to create department",
    });
  }
};
