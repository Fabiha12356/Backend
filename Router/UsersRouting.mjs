import { Router } from "express";
import { Getdata,Postdata,Updatedta,deleteDta } from "../Controllers/Users.mjs";
const routing = Router()

routing.get('/' , Getdata)
routing.post('/' , Postdata)
routing.put('/', Updatedta)
routing.delete('/',deleteDta)

export default routing