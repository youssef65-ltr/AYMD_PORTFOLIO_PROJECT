import mongoose from "mongoose";


const clientSchema = new mongoose.Schema({

    ProjectName: { type: String, required: true },
    entrepriseName : {type : String , required : true , unique : true},
    discription : {type : String , required : true},
    phone: { type: Number, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    image : {type : String , required : true}
    
});

const clientModel = mongoose.model("client" , clientSchema)

export default clientModel ;