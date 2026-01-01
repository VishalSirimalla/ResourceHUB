import mongoose, { Schema } from "mongoose";
const resourceSchema = new mongoose.Schema(
 {
    title:String,
    category:String,
    description:String,
    link:String
},
{
    timestamps:true
}
)
export default mongoose.model("Resource",resourceSchema)