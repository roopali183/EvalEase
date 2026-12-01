import bcrypt from 'bcrypt'
import { sendApprovalEmail, sendForgotPasswordEmail, sendRejectEmail, sendWelcomeEmail } from "../utils/EmailService.js";
import Evaluator from "../models/Evaluator.js";
import { generateRandomText } from '../utils/GenerateRandomText.js';

export const create = async (req, res) => {
    try {
        const evaluator = new Evaluator(req.body);

        const email = evaluator.email;

        const existingEvaluator = await Evaluator.findOne({ email });

        console.log(existingEvaluator)
        if (existingEvaluator) {
            return res.status(400).json({ message: "Evaluator already exists" });
        }

        evaluator.approved = false;

        await evaluator.save();


        sendWelcomeEmail(evaluator.email, evaluator.firstName);

        return res.status(200).json({ message: "Evaluator created successfully" });
    } catch (error) {
        console.error("Error creating evaluator:", error);
        return res.status(500).json({ message: "An error occurred while processing your request" });
    }
};


export const approveAccount = async (req, res) => {
    const { id } = req.params;

    try {

        const evaluator = await Evaluator.findById(id);

        if (!evaluator) {
            return res.status(404).json({ message: "Tech Expert not found" });
        }

        evaluator.approved = true;

        await evaluator.save();

        sendApprovalEmail(evaluator.email, evaluator.firstName);
        return res.status(200).json({ message: "Evaluator approved successfully" });

    } catch (error) {
        console.error("Error creating evaluator:", error);
        return res.status(500).json({ message: "An error occurred while processing your request" });
    }
}

export const rejectAccount = async (req, res) => {
    const { id } = req.params;

    try {

        const evaluator = await Evaluator.findById(id);

        if (!evaluator) {
            return res.status(404).json({ message: "Evaluator not found" });
        }

        evaluator.approved = false;

        await evaluator.save();

        sendRejectEmail(evaluator.email, evaluator.firstName);
        return res.status(200).json({ message: "Evaluator approved successfully" });

    } catch (error) {
        console.error("Error creating evaluator:", error);
        return res.status(500).json({ message: "An error occurred while processing your request" });
    }
}


export const findAll = async (req, res) => {
    return res.status(200).json(await Evaluator.find());
};

export const findById = async (req, res) => {
    const { id } = req.params;

    try {
        const evaluator = await Evaluator.findById(id);

        if (!evaluator) {
            return res.status(404)
                .json({ message: 'Evaluator not found' });
        }

        return res.status(200).json({ data: evaluator });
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
        const evaluator = await Evaluator.findByIdAndUpdate(id, updateData, { new: true });

        if (!evaluator) {
            return res.status(404)
                .json({ message: 'Evaluator not found' });
        }

        return res.status(200).json({ data: evaluator });
    } catch (error) {
        console.error(error);
        return res.status(500)
            .json({ message: 'Internal server error', error });
    }
};

export const deleteById = async (req, res) => {
    const id = req.params;

    try {
        const evaluator = await Evaluator.findByIdAndDelete(id);

        console.log(evaluator)
        if (!evaluator) {
            return res.status(404)
                .json({ message: 'Evaluator not found' });
        }

        return res.status(200)
            .json({ message: 'Evaluator deleted successfully' });
    } catch (error) {
        console.error(error);
        return res.status(500)
            .json({ message: 'Internal server error' });
    }
};

export const login = async (req, res) => {

    const { email, password } = req.body;

    try {
        const evaluator = await Evaluator.findOne({ email });
        if (!evaluator) {
            return res.status(404)
                .json({ message: "Tech Expert not found" });
        }

        if (evaluator.approved == false) {
            return res.status(401)
                .json({ message: "Your Account is not verified. Once it is verified we will let you know" });
        }

        const isMatch = await bcrypt.compare(password, evaluator.password); //true or false
        if (!isMatch) {
            return res.status(401).
                json({ message: "Invalid Credentials", status: 0 })
        }

        return res.status(200).
            json(evaluator)

    } catch (err) {
        return res.status(500)
            .json({ message: "Server Error", err })
    }
}

export const changePassword = async (req, res) => {

    const { oldPassword, newPassword } = req.body;
    const { id } = req.params;

    try {
        const evaluator = await Evaluator.findById(id)

        if (!evaluator) {
            return res.status(404)
                .json({ message: "Evaluator not found" });
        }

        const isMatch = await
            bcrypt.compare(oldPassword, evaluator.password);

        if (!isMatch) {
            return res.status(401)
                .json({ message: "Entered password is wrong" });
        }

        evaluator.password = newPassword;

        await evaluator.save();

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
        let evaluator = await Evaluator.findOne({ email });

        if (!evaluator) {
            return res.status(404)
                .json({ message: "Evaluator Not Found" });
        }

        const randomText = generateRandomText(8); // Generate an 8-character random string

        evaluator.password = randomText;

        evaluator = await Evaluator.findByIdAndUpdate(evaluator._id, evaluator, { new: true });

        console.log("Updated Password: ", randomText);
        sendForgotPasswordEmail(evaluator.email, evaluator.firstName, randomText);
        return res.status(200)
            .json({ message: "Success" });
    } catch (error) {
        return res.status(500)
            .json({ message: `Server error: ${error}` })
    }
}