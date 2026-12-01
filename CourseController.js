import Counter from "../models/Counter.js";
import Notification from "../models/Course.js";

export const createNotification = async (req, res) => {
    try {
        const notification = new Notification(req.body);

        const existingCourse = await Notification.findOne({ name: notification.name });

        if (existingCourse) {
            return res.status(400).json({ message: "Course already exists" });
        }

        await notification.save();

        // const counter = new Counter();

        // counter.course = notification.id;
        // counter.counterName = notification.name;
        // counter.counter = '0000';
        // await counter.save();

        return res.status(200).json({ message: 'Notification created successfully' });

    } catch (err) {
        console.error('Error creating category:', err);
        return res.status(500).json({ message: 'An error occurred while processing your request' });
    }
};


export const getAllNotifications = async (req, res) => {
    try {
        return res.status(200).json(await Notification.find());
    } catch (err) {
        console.error('Error fetching categories:', err);
        return res.status(500).json({ message: 'An error occurred while processing your request' });
    }
};

export const findCourseById = async (req, res) => {
    try {
        const course = await Notification.findById(req.params.id);
        if (!course) return res.status(404).json({
            message: 'Course not found'
        });
        return res.status(200).json(course);
    } catch (err) {
        console.error('Error fetching categories:', err);
        return res.status(500).json({ message: 'An error occurred while processing your request' });
    }


}


export const updateNotificationById = async (req, res) => {

    const { id } = req.params;
    const updateData = req.body;

    try {
        const notification = await Notification.findByIdAndUpdate(id, updateData, { new: true });

        return res.status(200).json({ data: notification });

    } catch (error) {
        console.error(error);
        return res.status(500)
            .json({ message: 'Internal server error', error });
    }
}


export const deleteNotificationById = async (req, res) => {
    const { id } = req.params;

    try {
        const notification = await Notification.findByIdAndDelete(id, { new: true });

        return res.status(200).json({ data: notification });

    } catch (error) {
        console.error(error);
        return res.status(500)
            .json({ message: 'Internal server error', error });
    }
}