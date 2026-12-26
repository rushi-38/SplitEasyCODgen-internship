const express = require("express");
const router = express.Router();



const {
    signup,
    login,
    creategroup,
    getMyGroups,
        getGroupByName,
        addExpense,
        joinGroup,
        removeGroupMember
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

router.post("/signup", signup);
router.post("/login", login);
router.get("/groups", authMiddleware, getMyGroups);
router.get("/groups/:groupName", authMiddleware, getGroupByName);
router.post("/expenses", authMiddleware, addExpense);
router.post("/joingroup", authMiddleware, joinGroup);
router.delete(
    "/groups/:groupId/members/:memberId",
    authMiddleware,
    removeGroupMember
);
module.exports = router;