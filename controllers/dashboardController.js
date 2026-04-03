import recordModel from "../models/Record.js";

const getSummary = async (req, res) => {
    try {
        const data = await recordModel.aggregate([
            {
                $group: {
                    _id: "$type",
                    total: { $sum: "$amount" }
                }
            }
        ]);
        let income = 0, expense = 0;
        data.forEach(item => {
            if (item._id === "income") income += item.total;
            else if (item._id === "expense") expense += item.total;
        });
        res.json({
            totalIncome: income,
            totalExpense: expense,
            balance: income - expense
        });
    }
    catch (err) {
        res.status(500).json({ message: "Server error" });
    }
};
const categorySummary = async (req, res) => {
    try {
        const data = await recordModel.aggregate([
            {
                $group: {
                    _id: "$category",
                    total: { $sum: "$amount" }
                }
            }
        ]);
        res.json(data);
    }
    catch (err) {
        res.status(500).json({ message: "Server error" });
    }
}

export { getSummary, categorySummary };