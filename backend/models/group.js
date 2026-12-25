const mongoose = require("mongoose");

const groupSchema = new mongoose.Schema(
    {
        name: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
},

        admin: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        inviteCode: {
            type: String,
            unique: true,
            required: true
        },
description: {
    type: String,
    trim: true,
    default: ""
},
        members: [
            {
                user: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "User",
                    required: true
                },

                role: {
                    type: String,
                    enum: ["admin", "member"],
                    default: "member"
                },

                joinedAt: {
                    type: Date,
                    default: Date.now
                }
            }
        ]
    },
    {
        timestamps: true
    }
);

const Group = mongoose.model("Group", groupSchema);

module.exports = Group;