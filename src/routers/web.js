const express = require("express");
const router = express.Router();
const config = require("config");

// import controller
const authController = require("../apps/controllers/apis/auth");
const userController = require("../apps/controllers/apis/user");
const dataController = require("../apps/controllers/apis/data");
const templeteController = require("../apps/controllers/apis/templete");



// Router
// Router of auth
router.post(`/admin/login`,authController.signIn);

// Router of user
router.get(`/users`, userController.index);
router.post(`/users/store`, userController.store);
router.get(`/users/:id`, userController.show);
router.put(`/users/:id/update`, userController.update);
router.delete(`/users/:id/delete`, userController.delete);

// Api of datas
router.get(`/datas`, dataController.getFindAll);
router.post(`/datas`, dataController.create);
router.get(`/datas/:id`, dataController.getFindOne);
router.get(`/report`, dataController.getReport);
router.put(`/datas/:id`, dataController.update);
router.delete(`/datas/:id`, dataController.remove);

// Api of templetes
router.get(`/templetes`,templeteController.getFindAll);
router.post(`/templetes`,templeteController.create);
router.get(`/templetes/:id`,templeteController.getFindOne);
router.put(`/templetes/:id`,templeteController.update);
router.delete(`/templetes/:id`,templeteController.remove);
module.exports = router;
