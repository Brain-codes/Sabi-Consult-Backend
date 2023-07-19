import WebState from '../models/WebState.js';
import StatusCodes from 'http-status-codes';

//Function to get site state 

const getSingleState = async (req, res) => {
    const state = await WebState.findOne({ _id: req.params.id });
    res.status(StatusCodes.OK).json({ success: true, data: state });
};
const getAllStates = async (req, res) => {
    const state = await WebState.find();
    res.status(StatusCodes.OK).json({ success: true, data: state });
};
const createState = async (req, res) => {
    const state = await WebState.create(req.body);
    res.status(StatusCodes.OK).json({ success: true, data: state });
};


export {
    getSingleState,
    getAllStates,
    createState,
};
