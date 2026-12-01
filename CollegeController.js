import bcrypt from 'bcrypt'
import { sendApprovalEmail, sendForgotPasswordEmail, sendRejectEmail, sendWelcomeEmail } from "../utils/EmailService.js";
import College from "../models/College.js";
import { generateRandomText } from '../utils/GenerateRandomText.js';
import Course from '../models/Course.js';
import Counter from '../models/Counter.js';

export const create = async (req, res) => {
    try {
        const college = new College(req.body);

        const email = college.email;

        const existingCollege = await College.findOne({ email });

        console.log(existingCollege)
        if (existingCollege) {
            return res.status(400).json({ message: "College already exists" });
        }

        college.approved = false;

        await college.save();


        sendWelcomeEmail(college.email, college.firstName);

        return res.status(200).json({ message: "College created successfully" });
    } catch (error) {
        console.error("Error creating college:", error);
        return res.status(500).json({ message: "An error occurred while processing your request" });
    }
};


export const approveAccount = async (req, res) => {
    const { id } = req.params;

    try {

        const college = await College.findById(id);

        const courses = await Course.find();

        if (!college) {
            return res.status(404).json({ message: "College not found" });
        }

        const counter = await Counter.find({ college: college.id });

        if (counter.length == 0) {
            for (let course of courses) {
                await Counter.create({
                    course: course.id,
                    college: college.id,
                    counterName: `${college.code}${course.name}`,
                    counter: "0000"
                })
            }

        }

        college.approved = true;

        await college.save();

        sendApprovalEmail(college.email, college.name);
        return res.status(200).json({ message: "College approved successfully" });

    } catch (error) {
        console.error("Error creating college:", error);
        return res.status(500).json({ message: "An error occurred while processing your request" });
    }
}

export const rejectAccount = async (req, res) => {
    const { id } = req.params;

    try {

        const college = await College.findById(id);

        if (!college) {
            return res.status(404).json({ message: "College not found" });
        }

        college.approved = false;

        await college.save();

        sendRejectEmail(college.email, college.name);
        return res.status(200).json({ message: "College approved successfully" });

    } catch (error) {
        console.error("Error creating college:", error);
        return res.status(500).json({ message: "An error occurred while processing your request" });
    }
}


export const findAll = async (req, res) => {
    return res.status(200).json(await College.find());
};

export const findById = async (req, res) => {
    const { id } = req.params;

    try {
        const college = await College.findById(id);

        if (!college) {
            return res.status(404)
                .json({ message: 'College not found' });
        }

        return res.status(200).json({ data: college });
    } catch (error) {
        console.error(error);
        return res.status(500)
            .json({ message: 'Internal server error' });
    }
};

export const updateById = async (req, res) => {
    const { id } = req.params;
    const updateData = req.body;

    try {
        const college = await College.findByIdAndUpdate(id, updateData, { new: true });

        if (!college) {
            return res.status(404)
                .json({ message: 'College not found' });
        }

        return res.status(200).json({ data: college });
    } catch (error) {
        console.error(error);
        return res.status(500)
            .json({ message: 'Internal server error', error });
    }
};

export const deleteById = async (req, res) => {
    const id = req.params;

    try {
        const college = await College.findByIdAndDelete(id);

        console.log(college)
        if (!college) {
            return res.status(404)
                .json({ message: 'College not found' });
        }

        return res.status(200)
            .json({ message: 'College deleted successfully' });
    } catch (error) {
        console.error(error);
        return res.status(500)
            .json({ message: 'Internal server error' });
    }
};

export const login = async (req, res) => {

    const { email, password } = req.body;

    try {
        const college = await College.findOne({ email });
        if (!college) {
            return res.status(404)
                .json({ message: "Tech Expert not found" });
        }

        if (college.approved == false) {
            return res.status(401)
                .json({ message: "Your Account is not verified. Once it is verified we will let you know" });
        }

        const isMatch = await bcrypt.compare(password, college.password); //true or false
        if (!isMatch) {
            return res.status(401).
                json({ message: "Invalid Credentials", status: 0 })
        }

        return res.status(200).
            json({ college })

    } catch (err) {
        return res.status(500)
            .json({ message: "Server Error", err })
    }
}

export const changePassword = async (req, res) => {

    const { oldPassword, newPassword } = req.body;
    const { id } = req.params;

    try {
        const college = await College.findById(id)

        if (!college) {
            return res.status(404)
                .json({ message: "College not found" });
        }

        const isMatch = await
            bcrypt.compare(oldPassword, college.password);

        if (!isMatch) {
            return res.status(401)
                .json({ message: "Entered password is wrong" });
        }

        college.password = newPassword;

        await college.save();

        return res.status(200)
            .json({
                message: "Password Changed Successfully :"
            });

    } catch (err) {
        return res.status(500)
            .json({ message: "Server error", err })
    }

}

export const forgotPassword = async (req, res) => {
    const { email } = req.params;
    try {

        console.log(email)
        let college = await College.findOne({ email });

        if (!college) {
            return res.status(404)
                .json({ message: "College Not Found" });
        }

        const randomText = generateRandomText(8); // Generate an 8-character random string

        college.password = randomText;

        college = await College.findByIdAndUpdate(college._id, college, { new: true });

        console.log("Updated Password: ", randomText);
        sendForgotPasswordEmail(college.email, college.firstName, randomText);
        return res.status(200)
            .json({ message: "Success" });
    } catch (error) {
        return res.status(500)
            .json({ message: `Server error: ${error}` })
    }
}