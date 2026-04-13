const cron = require("node-cron");
const todoModel = require("../model/todomodel");

const startReminderService = () => {
    // runs every minute
    cron.schedule("* * * * *", async () => {
        console.log(" Checking reminders...");

        const now = new Date();

        try {
            const todos = await todoModel.find({
                dueDate: { $lte: now },
                isCompleted: false,
                reminderSent: false
            }).populate("createdBy");

            for (let todo of todos) {
                console.log(` Reminder: ${todo.title} for user ${todo.createdBy}`);

                // mark as sent
                todo.reminderSent = true;
                await todo.save();
            }

        } catch (error) {
            console.log("Reminder error:", error);
        }
    });
};

module.exports = startReminderService;