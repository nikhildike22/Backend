const express = require('express');
const noteModel = require('./models/note.model')

const app = express();

app.use(express.json())

const notes = [];


app.post('/notes', async (req,res) => {
      const data = req.body;  // title , description
      await noteModel.create({
           title:data.title,
           description:data.description
      })

      res.status(201).json({
        message:"Note created successfully"
      })
})

app.get('/notes',async(req,res) => {
       const notes = await noteModel.find();

       res.status(200).json({
            message:"fatch notes",
            notes:notes
       })
})

app.delete('/notes/:id',async(req,res) => {
     const id = req.params.id;

     await noteModel.findByIdAndDelete({
        _id:id
     })

     res.status(200).json({
        message:"delete successfully"
     })
})

app.patch('/notes/:id',async(req,res) => {
     const id = req.params.id;
     const description = req.body.description

     await noteModel.findByIdAndUpdate({
        _id:id
     }, {
        description:description
     })

     res.status(200).json({
        message:"update successfully"
     })
})




// app.post('/notes', (req,res) => {
//     notes.push(req.body);

//     res.status(201).json({
//         message:"run well"
//     })
// })

// app.get('/notes',(req,res) => {
//     res.status(200).json({
//         message:"Data fatch successfully",
//         notes:notes
//     })
// })


// app.delete('/notes/:index', (req,res) => {
//      const index = req.params.index;

//      delete notes[ index ]

//      res.status(200).json({
//         message:"delte successfully"
//      })
// })

// app.patch('/notes/:index', (req,res) => {
//     const index = req.params.index;

//     const description =  req.body.description;

//     notes [index].description = description;

//     res.status(200).json({
//         message:"Update Successfully" 
//     })
        

// })

module.exports = app;