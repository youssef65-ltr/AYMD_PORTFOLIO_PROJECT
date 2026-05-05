import clientModel from "../models/clientModel.js";


export const index = async (req, res) => {
    const clients = await clientModel.find();
    if (clients) {
        res.status(200).json({success : true , clients})
    }
    res.send('All clients');
};

export const create = (req, res) => {
    res.send('Create client form');
};

export const store = (req, res) => {
    res.send('Store new client');
};

export const show = (req, res) => {
    res.send(`Show client ${req.params.id}`);
};

export const edit = (req, res) => {
    res.send(`Edit form for client ${req.params.id}`);
};

export const update = (req, res) => {
    res.send(`Update client ${req.params.id}`);
};

export const destroy = (req, res) => {
    res.send(`Delete client ${req.params.id}`);
};