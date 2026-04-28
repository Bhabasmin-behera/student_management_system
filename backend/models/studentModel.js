const db = require("../config/db");

exports.createStudent = async (data) => {
  const { name, email, age, marks } = data;

  const studentQuery = `
    INSERT INTO student_schema.students(name, email, age)
    VALUES($1, $2, $3)
    RETURNING *
  `;

  const studentResult = await db.query(studentQuery, [name, email, age]);

  const student = studentResult.rows[0];

  for (let item of marks) {
    await db.query(
      `INSERT INTO student_schema.marks(student_id, subject, marks)
       VALUES($1, $2, $3)`,
      [student.id, item.subject, item.marks]
    );
  }

  return student;
};


exports.getStudents = async (page, limit ,search) => {
  const offset = (page - 1) * limit;

     const searchQuery = `
    WHERE 
      CAST(id AS TEXT) ILIKE $1
      OR name ILIKE $1
  `;

  const students = await db.query(
    `SELECT * FROM student_schema.students
    ${searchQuery}
     ORDER BY id DESC
     LIMIT $2 OFFSET $3`,
     [`%${search}%`, limit, offset]
  );

  const total = await db.query(`SELECT COUNT(*) FROM student_schema.students 
    ${searchQuery}`, [`%${search}%`] );

  return {
    data: students.rows,
    total: parseInt(total.rows[0].count),
  };
};

exports.getStudentById = async (id) => {
  const student = await db.query(
    `SELECT * FROM student_schema.students WHERE id = $1`,
    [id]
  );

  const marks = await db.query(
    `SELECT subject, marks FROM student_schema.marks WHERE student_id = $1`,
    [id]
  );

  return {
    ...student.rows[0],
    marks: marks.rows,
  };
};

// exports.updateStudent = async (id, data) => {
//   const { name, email, age } = data;

//   const result = await db.query(
//     `UPDATE student_schema.students
//      SET name = $1, email = $2, age = $3
//      WHERE id = $4
//      RETURNING *`,
//     [name, email, age, id]
//   );

//   return result.rows[0];
// };


exports.updateStudent = async (
  id,
  name,
  email,
  age,
  marks
) => {

  // update student

  await db.query(
    `
    UPDATE student_schema.students
    SET
      name = $1,
      email = $2,
      age = $3
    WHERE id = $4
    `,
    [
      name,
      email,
      age,
      id,
    ]
  );

  // delete old marks

  await db.query(
    `
    DELETE FROM student_schema.marks
    WHERE student_id = $1
    `,
    [id]
  );

  // insert updated marks

  if (
    marks &&
    marks.length > 0
  ) {

    for (let mark of marks) {

      await db.query(
        `
        INSERT INTO student_schema.marks (
          student_id,
          subject,
          marks
        )
        VALUES ($1, $2, $3)
        `,
        [
          id,
          mark.subject,
          mark.marks,
        ]
      );

    }

  }

};

exports.deleteStudent = async (id) => {
  await db.query(`DELETE FROM student_schema.students WHERE id = $1`, [id]);
};
