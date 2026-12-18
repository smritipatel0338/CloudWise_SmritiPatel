import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import Scenario from "./models/Scenario.js";
import { estimate, validateWorkload } from "./services/engine.js";

const app=express();
app.use(cors({origin:process.env.FRONTEND_ORIGIN?.split(",") || true}));
app.use(express.json({limit:"1mb"}));
let dbReady=false;
if(process.env.MONGODB_URI){
  mongoose.connect(process.env.MONGODB_URI).then(()=>{dbReady=true;console.log("MongoDB connected");})
    .catch(err=>console.error("MongoDB connection failed:",err.message));
}
const memory=[];
app.get("/health",(req,res)=>res.json({roll_no:process.env.ROLL_NO||"UPDATE_ROLL_NUMBER",problem:2,commit:process.env.COMMIT_SHA||"local",database:dbReady?"connected":"not-connected"}));
app.post("/api/estimate",(req,res,next)=>{try{res.json(estimate(req.body));}catch(e){next(e);}});
app.post("/api/scenarios",async(req,res,next)=>{try{
  const {name="Untitled scenario",workload}=req.body; validateWorkload(workload);
  const result=estimate(workload);
  if(dbReady){const doc=await Scenario.create({name,workload,result});return res.status(201).json({id:doc.id,...doc.toObject()});}
  const doc={id:String(Date.now())+Math.random().toString(36).slice(2,7),name,workload,result,createdAt:new Date().toISOString()};memory.unshift(doc);res.status(201).json(doc);
}catch(e){next(e);}});
app.get("/api/scenarios",async(req,res,next)=>{try{const items=dbReady?await Scenario.find().sort({createdAt:-1}).limit(100):memory;res.json(items);}catch(e){next(e);}});
app.get("/api/scenarios/compare",(req,res)=>{const ids=String(req.query.ids||"").split(",");const items=memory.filter(x=>ids.includes(x.id));res.json(items);});
app.get("/api/scenarios/:id",async(req,res,next)=>{try{const item=dbReady?await Scenario.findById(req.params.id):memory.find(x=>x.id===req.params.id);if(!item)return res.status(404).json({error:"Scenario not found"});res.json(item);}catch(e){next(e);}});
app.use((err,req,res,next)=>{console.error(err);res.status(err.status||500).json({error:err.message||"Server error"});});
const port=process.env.PORT||5000;
app.listen(port, "0.0.0.0", () => {
    console.log(`Server running on port ${port}`);
});
