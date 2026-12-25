const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Group = require("../models/group");
const crypto = require("crypto");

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
console.log("Group name from URL:", groupName);
        const group = await Group.findOne({
            name: groupName.trim().toLowerCase()
        }).populate("members.user", "name username email");
console.log("Group found:", group);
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