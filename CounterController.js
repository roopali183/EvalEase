import Notification from "../models/Counter.js";

export const createNotification = async (req, res) => {
    try {
        const notification = new Notification(req.body);

        await notification.save();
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