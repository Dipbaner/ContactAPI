import express from 'express';
import { Contact } from '../model/Contact.js';

// API -> /api/contact/save
export const save = async (req, res) => {
    const { name, email, mobile, bloodgroup } = req.body;
    if (name == "" || email == "" || mobile == "" || bloodgroup == "") {
        return res.json({
            message: "All Field is required",
            status: false
        });
    }
    const checkData = await Contact.findOne({ email });
    if (checkData) {
        return res.json({ message: 'user already exits' });
    }
    const contact = await Contact.create({ name, email, mobile, bloodgroup });
    res.json({
        message: 'Contact Saved Successfully',
        status: true,
        contact: contact
    })
};

// API -> /api/contact/getAllContact

export const getContacts = async (req, res) => {

    let contacts = await Contact.find();

    if(!contacts){
        res.json({
            message : "No Contact Available",
            status : false,
        });
    }
    else{
        res.json({
            message : "All contact fetch",
            contacts,
            status : true,
        });
    }
};


export const getContactById = async (req, res) => {
    const contact = await Contact.findOne({email : req.params.id });
    if(!contact) {
        res.json({
            message : "Contact Not Found",
            status : false
        });
    }
    else{
        res.json({
            message : "Contact Found",
            contact : contact,
        });
    }
};

// API -> /api/contact/update/id

export const updateContactById = async (req, res) => {
    let id = req.params.id;
    let { name, email, mobile, bloodgroup } = req.body;

    let updateContact = await Contact.findByIdAndUpdate(id, 
        {
            name, 
            email, 
            mobile, 
            bloodgroup
    }, 
    {
        new : true
    }, 
    
);
if(updateContact){
    res.json({
        message : "Contact Update Successfully",
        status : true,
        data : updateContact
    });

}
else {
    res.json({
        message : "Contact Not Found",
        status : false,
    });
}

}


export const deleteContact = async (req, res) => {

    let id = req.params.id;

    const delContact = await Contact.findByIdAndDelete(id);

    if(delContact){
        res.json({
            message : "Contact deleted Successfully",
            status : true,
        });
    }
    else{
        res.json({
            message : "Contact Cannot be Deleted",
            status : false,
        });
    }
}

// Login API


