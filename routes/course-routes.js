const express = require("express");
const CoursesFun = require("../controllers/course-controllers");

const router = express.Router();

router.get("/", CoursesFun.getAllCourses);
router.get("/:id", CoursesFun.getCourse);

router.post("/", CoursesFun.createCourse);

router.delete("/:id", CoursesFun.deleteCourse);

router.put("/:id", CoursesFun.updateCourse);


module.exports = router;