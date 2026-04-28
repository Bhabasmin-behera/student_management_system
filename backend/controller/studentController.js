const studentModel = require("../models/studentModel");

exports.createStudent = async (req, res) => {
  try {
    const student = await studentModel.createStudent(req.body);

    res.status(201).json({
      success: true,
      data: student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



exports.getStudents = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const search = req.query.search || "";

    const result = await studentModel.getStudents(page, limit ,search);

    res.json({
      success: true,
      currentPage: page,
      totalRecords: result.total,
      totalPages: Math.ceil(result.total / limit),
      data: result.data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getStudentById = async (req, res) => {
  try {
    const student = await studentModel.getStudentById(req.params.id);

    res.json({
      success: true,
      data: student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// exports.updateStudent = async (req, res) => {
//   try {
//     const student = await studentModel.updateStudent(
//       req.params.id,
//       req.body
//     );

//     res.json({
//       success: true,
//       data: student,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

exports.updateStudent = async (
  req,
  res
) => {

  try {

    const { id } = req.params;

    const {
      name,
      email,
      age,
      marks,
    } = req.body;

    await studentModel.updateStudent(
      id,
      name,
      email,
      age,
      marks
    );

    res.json({
      success: true,
      message:
        "Student updated successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

exports.deleteStudent = async (req, res) => {
  try {
    await studentModel.deleteStudent(req.params.id);

    res.json({
      success: true,
      message: "Student deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};