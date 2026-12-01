import AnswerSheet from "../models/AnswerSheet.js";

export const create = async (req, res) => {
    try {

        const {
            student,
            college,
            subject,
            course,
            subjectName,
            studentName,
            courseName,
            rollNo
        } = req.body;

        const files = req.files;

        const document = files?.document?.[0]?.path;

        const newDetails = new AnswerSheet({
            student,
            college,
            subject,
            course,
            document,
            subjectName,
            studentName,
            courseName,
            rollNo
        });


        await newDetails.save();
        return res.status(200).json({ message: 'AnswerSheet created successfully' });

    } catch (err) {
        console.error('Error creating category:', err);
        return res.status(500).json({ message: 'An error occurred while processing your request' });
    }
};


export const getAllAnswerSheets = async (req, res) => {
    try {
        return res.status(200).json(await AnswerSheet.find());
    } catch (err) {
        console.error('Error fetching categories:', err);
        return res.status(500).json({ message: 'An error occurred while processing your request' });
    }
};

export const getAnswerSheetsByStudent = async (req, res) => {
    try {
        return res.status(200).json(await AnswerSheet.find({ student: req.params.student }));
    } catch (err) {
        console.error('Error fetching categories:', err);
        return res.status(500).json({ message: 'An error occurred while processing your request' });
    }
}

export const getAnswerSheetsBySubject = async (req, res) => {
    try {
        return res.status(200).json(await AnswerSheet.find({ subject: req.params.subject }));
    } catch (err) {
        console.error('Error fetching categories:', err);
        return res.status(500).json({ message: 'An error occurred while processing your request' });
    }
}

export const getByCollege = async (req, res) => {
    try {
        return res.status(200).json(await AnswerSheet.find({ college: req.params.college }));
    } catch (err) {
        console.error('Error fetching categories:', err);
        return res.status(500).json({ message: 'An error occurred while processing your request' });
    }

}

export const getAnswerSheetByStudentAndSubject = async (req, res) => {
    try {
        return res.status(200).json(await AnswerSheet.find({
            student: req.params.student,
            subject: req.params.subject
        }));
    } catch (err) {
        console.error('Error fetching categories:', err);
        return res.status(500).json({ message: 'An error occurred while processing your request' });
    }
}

export const updateAnswerSheetById = async (req, res) => {

    const { id } = req.params;
    const updateData = req.body;

    console.log(req.params);
    console.log(req.body)
    try {
        const answerSheet = await AnswerSheet.findByIdAndUpdate(id, updateData, { new: true });

        return res.status(200).json({ data: answerSheet });

    } catch (error) {
        console.error(error);
        return res.status(500)
            .json({ message: 'Internal server error', error });
    }
}


export const deleteAnswerSheetById = async (req, res) => {
    const { id } = req.params;

    try {
        const answerSheet = await AnswerSheet.findByIdAndDelete(id, { new: true });

        return res.status(200).json({ data: answerSheet });

    } catch (error) {
        console.error(error);
        return res.status(500)
            .json({ message: 'Internal server error', error });
    }
}