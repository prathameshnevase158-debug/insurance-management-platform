import prisma from "../config/prisma.js";

// ================= UPLOAD DOCUMENT =================

export const uploadDocument = async (req, res) => {
  try {
    const { customerId } = req.body;

    const customer = await prisma.customer.findUnique({
      where: { id: Number(customerId) },
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const document = await prisma.document.create({
      data: {
        customerId: Number(customerId),
        fileName: req.file.originalname,
filePath: req.file.filename,      },
    });

document.fileUrl =
  "http://localhost:5000/uploads/documents/" +
  document.filePath;

    res.status(201).json({
      success: true,
      message: "Document Uploaded Successfully",
      document,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ================= GET ALL DOCUMENTS =================

export const getDocuments = async (req, res) => {

  try {

    const documents = await prisma.document.findMany({
      include: {
        customer: {
          include: {
            user: true,
          },
        },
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
      count: updatedDocuments.length,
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

// ================= GET DOCUMENT BY ID =================

export const getDocumentById = async (req, res) => {

  try {

    const { id } = req.params;

    const document = await prisma.document.findUnique({
      where: {
        id: Number(id),
      },
      include: {
        customer: {
          include: {
            user: true,
          },
        },
      },
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

 document.fileUrl =
  "http://localhost:5000/uploads/documents/" +
  document.filePath;
  
    res.status(200).json({
      success: true,
      document,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};

// ================= UPDATE DOCUMENT =================

export const updateDocument = async (req, res) => {

  try {

    const { id } = req.params;

    const document = await prisma.document.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    const updateData = {};

    if (req.body.customerId) {
      updateData.customerId = Number(req.body.customerId);
    }

    if (req.file) {
      updateData.fileName = req.file.originalname;
updateData.filePath = req.file.filename;
    }

    const updatedDocument = await prisma.document.update({
      where: {
        id: Number(id),
      },
      data: updateData,
    });

updatedDocument.fileUrl =
  "http://localhost:5000/uploads/documents/" +
  updatedDocument.filePath;

    res.status(200).json({
      success: true,
      message: "Document Updated Successfully",
      document: updatedDocument,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};

// ================= DELETE DOCUMENT =================

export const deleteDocument = async (req, res) => {

  try {

    const { id } = req.params;

    const document = await prisma.document.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    await prisma.document.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      success: true,
      message: "Document Deleted Successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

};


// ================= VERIFY DOCUMENT =================

export const verifyDocument = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { verificationStatus, verificationRemarks } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid document ID",
      });
    }

    if (!["VERIFIED", "REJECTED"].includes(verificationStatus)) {
      return res.status(400).json({
        success: false,
        message: "Status must be VERIFIED or REJECTED",
      });
    }

    const document = await prisma.document.findUnique({
      where: { id },
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found",
      });
    }

    const updatedDocument = await prisma.document.update({
      where: { id },
      data: {
        verificationStatus,
        verificationRemarks: verificationRemarks || null,
        verifiedAt: new Date(),
        verifiedById: req.user.id,
      },
    });

    return res.status(200).json({
      success: true,
      message: `Document ${verificationStatus.toLowerCase()} successfully`,
      document: updatedDocument,
    });
  } catch (error) {
    console.error("Document verification failed:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to verify document",
    });
  }
};
