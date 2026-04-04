import userModel from "../models/User.js";

const getUsers = async (req,res) => {
    const users = await userModel.find();
    res.json(users);

};
const updateRole = async (req,res) => {
    const { role } = req.body;
    const validRoles = ["viewer","analyst","admin"];
    if(!validRoles.includes(role)){
        return res.status(400).json({ message : "Role is not valid"});
    }
    const user = await userModel.findByIdAndUpdate( req.params.id ,role,{ new : true });
    res.json(user);
};
const toggleActive = async (req,res) => {
    const user = await userModel.findById(req.params.id);
    user.isActive = !user.isActive;
    await user.save();
    res.json(user);
};


export { getUsers,updateRole,toggleActive };