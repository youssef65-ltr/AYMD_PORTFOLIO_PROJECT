import clientModel from "../models/clientModel.js";


export const index = async (req, res) => {
    try {
        const clients = await clientModel.find();
    if (clients) {
        res.status(200).json({success : true , clients});
    }
    }catch (err) {
        res.json({success : false , message : err.message});
    }
    
};

export const store = async (req, res) => {
    try {
        const clientData = req.body ;
        const image = req.file.filename ;
        const client = new clientModel({
            ...clientData , image
        })

        const savedClient = await client.save();

        !savedClient && res.json({success : false , message : "something went wrong"});
        res.status(200).json({success : true , message : "client created successfully"})  
    }catch (err) {
        res.json({success : false , message : err.message});
        console.log(err.message)
    }
    
};

export const show = (req, res) => {
    res.send(`Show client ${req.params.id}`);
};

export const update = (req, res) => {
    res.send(`Update client ${req.params.id}`);
};

export const destroy = (req, res) => {
    res.send(`Delete client ${req.params.id}`);
};