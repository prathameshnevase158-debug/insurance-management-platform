import prisma from "../config/prisma.js";

export const getMyDocuments = async (req, res) => {

  try {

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

    const documents = await prisma.document.findMany({

      where: {
        customerId: customer.id,
      },

      orderBy: {
        id: "desc",
      },

    });

    const updatedDocuments = documents.map((doc) => ({

      ...doc,

      fileUrl:
        "http://localhost:5000/uploads/documents/" +
        doc.filePath,

    }));

    res.status(200).json({

      success: true,

      documents: updatedDocuments,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({

      success: false,
      message: "Server Error",

    });

  }

};