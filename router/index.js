const sample = require('../model/sample')
const express = require("express")

const router = express.Router()



router.post("/sampledata", async (req, res) => {

    try {
        const { name, age, email } = req.body
        console.log(name, age, email)
        if (!name || !age || !email) {
            return res.json({
                sucess: false,
                message: 'please fill all the fields'
            })
        }

            const newdata = new sample({
                name ,
                age ,
                email
            });

            await newdata.save();

        return res.json({
            success: true,
            message: 'Data saved successfully',
            data: newData
        });
    }
    catch (err) {
        console.error(err);
        return res.json({ success: false, message: 'server error' });
    }


})