import mongoose from "mongoose";
const ScenarioSchema = new mongoose.Schema({
  name:{type:String,default:"Untitled scenario"},
  workload:{type:mongoose.Schema.Types.Mixed,required:true},
  result:{type:mongoose.Schema.Types.Mixed,required:true}
},{timestamps:true});
export default mongoose.model("Scenario",ScenarioSchema);
