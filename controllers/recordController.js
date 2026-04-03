import recordModel from "../models/Record.js";

const createRecord = async (req,res) => {
    const { amount,type,category } = req.body;

    if(!amount || !type || !category){
        return res.status(400).json({ message : "All fields are required"});
    }
    const record = await recordModel.create({ ...req.body,user:req.user.id});
    res.status(201).json(record);
};

const getRecords = async (req,res) => {
    const { type,category } = req.query;
    let filter = {};
    if(type) filter.type = type;
    if(category) filter.category = category;

    const records = await recordModel.find(filter);
    res.status(201).json(records);

}
const updataRecord = async (req,res) => {
    const record = await recordModel.findByIdAndUpdate(req.params.id,req.body,{new : true});
    res.json(record);

}
const deleteRecord = async (req,res) => {
    await recordModel.findByIdAndDelete(req.params.id);
    res.json({ message : "Record deleted" });
}

export { createRecord,getRecords,updataRecord,deleteRecord };