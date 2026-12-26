const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Group = require("../models/group");
const crypto = require("crypto");
const mongoose = require("mongoose");
const Expense = require("../models/Expense");
module.exports.signup = async (req, res) => {
    try {

        // 1. Get user details
        const { name, username, email, phone, password } = req.body;

        // 2. Validate fields
        if (!name || !username || !email || !phone || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill all fields"
            });
        }

        // 3. Check password length
        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 6 characters"
            });
        }

        // 4. Check existing user
        const existingUser = await User.findOne({
            $or: [
                { email: email.trim().toLowerCase() },
                { username: username.trim().toLowerCase() },
                { phoneNumber: phone.trim() }
            ]
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email, username or phone number already exists"
            });
        }

        // 5. Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 6. Create user
        const newUser = await User.create({
            name: name.trim(),
            username: username.trim().toLowerCase(),
            email: email.trim().toLowerCase(),
            phoneNumber: phone.trim(),
            password: hashedPassword
        });

        // 7. Generate JWT
        const token = jwt.sign(
            { id: newUser._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        // 8. Send response
        res.status(201).json({
            success: true,
            message: "Account created successfully",
            user: {
                id: newUser._id,
                name: newUser.name,
                username: newUser.username,
                email: newUser.email,
                phoneNumber: newUser.phoneNumber
            },
            token
        });

    } catch (error) {

        console.log("Signup Error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email, username or phone number already exists"
            });
        }

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};


module.exports.login = async (req, res) => {

    try {

        // 1. Get login details
        const { email, password } = req.body;

        // 2. Validate fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please enter email and password"
            });
        }

        // 3. Find user
        const checkuser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (!checkuser) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // 4. Compare password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            checkuser.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // 5. Generate JWT
        const token = jwt.sign(
            { id: checkuser._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        // 6. Send response
        res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                id: checkuser._id,
                name: checkuser.name,
                username: checkuser.username,
                email: checkuser.email,
                phoneNumber: checkuser.phoneNumber
            },
            token
        });

    } catch (error) {

        console.log("Login Error:", error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

module.exports.getMyGroups = async (req, res) => {
    try {
        const groups = await Group.find({
            "members.user": req.user._id
        }).populate("members.user", "name username email");
        console.log(
            "Groups in database:",
            groups.map(group => group.name)
        );
        return res.status(200).json({
            success: true,
            count: groups.length,
            groups
        });

    } catch (error) {
        console.log("Fetch Groups Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch groups"
        });
    }
};


module.exports.getGroupByName = async (req, res) => {
    try {
        const { groupName } = req.params;
        
        const group = await Group.findOne({
            name: groupName.trim().toLowerCase()
        }).populate("members.user", "name username email");
        
        if (!group) {
            return res.status(404).json({
                success: false,
                message: "Group not found"
            });
        }

        // Check whether logged-in user belongs to this group
        const isMember = group.members.some(
            (member) => member.user._id.toString() === req.user._id.toString()
        );

        if (!isMember) {
            return res.status(403).json({
                success: false,
                message: "You are not a member of this group"
            });
        }

        return res.status(200).json({
            success: true,
            group
        });

    } catch (error) {
        console.log("Get Group Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch group"
        });
    }
};

module.exports.addExpense = async (req, res) => {
    try {
        const {
            group,
            title,
            amount,
            paidBy,
            splitAmong,
            expenseDate,
            splitType,
            description
        } = req.body;

        // 1. Validate required fields
        if (
            !group ||
            !title?.trim() ||
            !paidBy ||
            !amount ||
            !splitAmong ||
            !expenseDate ||
            !splitType
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        // 2. Validate amount
        const totalAmount = Number(amount);

        if (!Number.isFinite(totalAmount) || totalAmount <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid expense amount"
            });
        }

        // 3. Validate split type
        if (splitType !== "Equal") {
            return res.status(400).json({
                success: false,
                message: "Only equal splitting is currently supported"
            });
        }

        // 4. Validate selected members
        if (
            !Array.isArray(splitAmong) ||
            splitAmong.length === 0 ||
            !splitAmong.every(id => mongoose.isValidObjectId(id))
        ) {
            return res.status(400).json({
                success: false,
                message: "Please select valid members"
            });
        }

        // 5. Find group
        if (!mongoose.isValidObjectId(group)) {
            return res.status(400).json({
                success: false,
                message: "Invalid group ID"
            });
        }

        const selectedGroup = await Group.findById(group);

        if (!selectedGroup) {
            return res.status(404).json({
                success: false,
                message: "Group not found"
            });
        }

        // 6. Check logged-in user membership
        const isMember = selectedGroup.members.some(
            member => member.user.toString() === req.user._id.toString()
        );

        if (!isMember) {
            return res.status(403).json({
                success: false,
                message: "You are not a member of this group"
            });
        }

        // 7. Check payer membership
        const payerExists = selectedGroup.members.some(
            member => member.user.toString() === paidBy
        );

        if (!payerExists) {
            return res.status(400).json({
                success: false,
                message: "Payer is not a member of this group"
            });
        }

        // 8. Check selected members belong to group
        const groupMemberIds = selectedGroup.members.map(
            member => member.user.toString()
        );

        const uniqueSelectedMembers = [...new Set(splitAmong)];

        if (
            uniqueSelectedMembers.length !== splitAmong.length ||
            !uniqueSelectedMembers.every(id => groupMemberIds.includes(id))
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid or duplicate selected members"
            });
        }

        // 9. Calculate equal shares (in paise to avoid rounding errors)
        const totalPaise = Math.round(totalAmount * 100);
        const baseShare = Math.floor(totalPaise / splitAmong.length);
        const remainder = totalPaise % splitAmong.length;

        const memberShares = uniqueSelectedMembers.map((user, index) => ({
            user,
            share: (baseShare + (index < remainder ? 1 : 0)) / 100
        }));

        // 10. Save expense
        const newExpense = new Expense({
            group,
            title: title.trim(),
            amount: totalPaise / 100,
            paidBy,
            splitAmong: memberShares,
            expenseDate,
            splitType,
            description
        });

        await newExpense.save();

        return res.status(201).json({
            success: true,
            message: "Expense added successfully",
            expense: newExpense
        });

    } catch (error) {
        console.log("Add Expense Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};

// JOIN GROUP
module.exports.joinGroup = async (req, res) => {
    try {
        // 1. Get invite code
        const { inviteCode } = req.body;

        // 2. Validate invite code
        if (!inviteCode || !inviteCode.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter an invite code"
            });
        }

        // 3. Normalize invite code
        const code = inviteCode.trim().toUpperCase();

        // 4. Find group
        const group = await Group.findOne({
            inviteCode: code
        });

        if (!group) {
            return res.status(404).json({
                success: false,
                message: "Invalid invite code. Group not found"
            });
        }

        // 5. Check existing membership
        const alreadyMember = group.members.some(
            member =>
                member.user.toString() === req.user._id.toString()
        );

        if (alreadyMember) {
            return res.status(409).json({
                success: false,
                message: "You are already a member of this group"
            });
        }

        // 6. Add user as a normal member
        group.members.push({
            user: req.user._id,
            role: "member"
        });

        // 7. Save group
        await group.save();

        return res.status(200).json({
            success: true,
            message: "Successfully joined the group",
            group: {
                id: group._id,
                name: group.name,
                description: group.description,
                inviteCode: group.inviteCode
            }
        });

    } catch (error) {
        console.log("Join Group Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to join group"
        });
    }
};

// REMOVE MEMBER FROM GROUP
module.exports.removeGroupMember = async (req, res) => {
    try {
        const { groupId, memberId } = req.params;

        // Find group
        const group = await Group.findById(groupId);

        if (!group) {
            return res.status(404).json({
                success: false,
                message: "Group not found"
            });
        }

        // Check whether logged-in user is group admin
        if (group.admin.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "Only group admin can remove members"
            });
        }

        // Prevent admin from removing themselves
        if (memberId === req.user._id.toString()) {
            return res.status(400).json({
                success: false,
                message: "Admin cannot remove themselves"
            });
        }

        // Check whether member exists
        const memberExists = group.members.some(
            member => member.user.toString() === memberId
        );

        if (!memberExists) {
            return res.status(404).json({
                success: false,
                message: "Member not found in this group"
            });
        }

        // Remove member
        group.members = group.members.filter(
            member => member.user.toString() !== memberId
        );

        await group.save();

        return res.status(200).json({
            success: true,
            message: "Member removed successfully"
        });

    } catch (error) {
        console.log("Remove Member Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to remove member"
        });
    }
};