const express = require('express');
const router = express.Router();

const userController = require('../Controllers/userControllers');

router.get('/',userController.getUser);
router.post('/',userController.addUser);
router.delete('/:id',userController.deleteUser);
router.put('/:id',userController.editUser);


module.exports = router;