

const express = require('express')
const UserController = require('../Controllers/UserController')
const { auth, admin } = require('../Middleware/auth')
const upload = require('../Middleware/multer')

console.log("USER ROUTES FILE LOADED")

const router = express.Router()

router.post('/register', upload.single('userImage'), UserController.register)
router.post('/login', UserController.login)
router.get('/getUserinfo', auth, UserController.getUserInfo)
router.get('/doctorlist', auth, UserController.doctorList)

// 👑 ADMIN ONLY
router.get('/allUsers', auth, admin, UserController.getAllUsers)
router.put(
  "/photo",
  auth,                        // must be logged in
  upload.single("userImage"),  // multer middleware
  UserController.updatePhoto
);

module.exports = router