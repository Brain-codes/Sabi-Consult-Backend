import mongoose from 'mongoose';


const WebStateSchema = new mongoose.Schema({
    siteName: {
        type: String,
        required: true,
    },
    state: {
        type: Boolean,
        default: true
    }
});



export default mongoose.model('WebState', WebStateSchema);
