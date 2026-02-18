import express from 'express';
import { save, getContacts, getContactById, updateContactById, deleteContact } from "./../controllers/contactController.js"
import { isAuthenticate } from '../middleware/Auth.js';
console.log("Contact routes loaded");

const router = express.Router();

router.post("/save", isAuthenticate, save);

router.get("/getAllContacts", getContacts);

router.get("/getContactById/:id", getContactById);

router.put("/updateContactById/:id", updateContactById);

router.delete("/deleteContactById/:id", deleteContact);



export const contactRoutes = router;