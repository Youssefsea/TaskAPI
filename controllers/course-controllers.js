
const fs = require("fs");

let courses = JSON.parse(fs.readFileSync("../Data.json", "utf-8"));


const getCourse = (req, res) => {
    const id = req.params.id;
    const course = courses.find((course) => course.id === id);
    if (!course) {
        return res.status(404).json({ status: "fail", message: "Course not found" });
    }
    res.status(200).json({status:"success", data:{course}});
}


const getAllCourses = (req, res) => {
    res.status(200).json({ status: "success", data: { courses } });
}


const createCourse = (req, res) => {
   
    let newID=courses.length > 0 ? (parseInt(courses[courses.length - 1].id) + 1).toString() : "1";
       const newCourse = {id: newId,...req.body,};
    courses.push(newCourse);
    fs.writeFileSync("./Data.json", JSON.stringify(courses));
    res.status(201).json({ status: "success", data: { newCourse } });
};

const deleteCourse = (req, res) => {
    const id = req.params.id;
    const courseIndex = courses.findIndex((course) => course.id === id);
    if (courseIndex === -1) {
        return res.status(404).json({ status: "fail", message: "Course not found" });
    }
    const deletedCourse = courses.splice(courseIndex, 1);
    fs.writeFileSync("./Data.json", JSON.stringify(courses));
    res.status(200).json({status:"success", data:{deletedCourse}});
}


const updateCourse = (req, res) => {
  const courseId = +req.params.id;
  const course = courses.find((course) => course.id === courseId);
  const index = courses.findIndex((course) => course.id === courseId);
if (!course) {
return res.status(404).json({status:'error' ,message: "Course not found",});}

  const updatedCourse = Object.assign(course, req.body);

  courses[index] = updatedCourse;

  fs.writeFile(
    "./data/courses-data.json",
    JSON.stringify(courses, null, 2),
    (err) => {
      if (err) {
        return res.status(500).json({
          status: "error",
          message: "Error updating course",
        });
      }

      res.status(200).json({
        status: "success",
        message: "Course updated successfully",
        data: {
          course: updatedCourse,
        },
      });
    }
  );
};


module.exports = {
    getCourse,
    getAllCourses,
    createCourse,
    deleteCourse,
    updateCourse
};