const express = require("express")
const userController = require("../controller/userController")

const projectController = require("../controller/projectController")
const jwtMiddleware = require("../middleware/jwtMiddleware")
const multerMiddleware = require("../middleware/multerMiddleware")

const router = new express.Router()

router.post("/register",userController.registerController)

router.post("/login",userController.loginController)

router.post("/add-project",jwtMiddleware,multerMiddleware.single("projectIMG"),projectController.addProject)

router.get("/get-project",projectController.getProjectsHomePage)

router.get("/all-projects",jwtMiddleware,projectController.getAllProjects)

router.get("/user-project",jwtMiddleware,projectController.userProjectsGet)

router.put("/project/:id/edit",jwtMiddleware, multerMiddleware.single("projectIMG") ,projectController.editProjectController)

router.delete("/project/:id/delete",jwtMiddleware,projectController.deleteProjectsController)

router.put("/update-Profile",jwtMiddleware,multerMiddleware.single("profilePic"),userController.updateProfileController)


module.exports = router