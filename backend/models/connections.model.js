import mongoose from "mongoose";

const connectionRequest  = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    connectionId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    status_accepted:{
        type: Boolean,
        default: false
    }
});

const ConnectionRequest = mongoose.model("ConnectionRequest", connectionRequest);
export default ConnectionRequest;
