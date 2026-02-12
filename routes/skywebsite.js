const express =require('express')
const router = express.Router();

const blogRegister =require('../models/blogRegister');

router.get('/skyBlog',(req,res)=>{
    res.render('skyForm')
})

router.post('/skyBlog', async (req, res) => {
  try {
    const newBlog = new blogRegister(req.body);
    await newBlog.save();
    res.redirect('/blogs');  
  } catch (error) {
    res.status(400).send('Error saving blog');
    console.log(error);
  }
});

router.get('/blogs', async (req, res) => {
  try {
    const blogs = await blogRegister.find();
    res.render('blogList', { blogs }); 
  } catch (error) {
    res.status(500).send('Error fetching blogs');
    console.log(error);
  }
});




//  update 
router.get('/updateblog/:id', async(req, res) => {
  try {
    const updateBlog = await blogRegister.findOne({_id: req.params.id});
    res.render('update-blog', {blog: updateBlog});
  } catch(error) {
    res.status(400).send('Unable to find item in db');
    console.log(error);
  }
});

router.post('/updateblog', async (req, res) => {
  try {
  
    await blogRegister.findByIdAndUpdate({ _id: req.query.id }, req.body);
    res.redirect('/blogs'); 
  } catch (error) {
    res.status(400).send('Update failed');
    console.log(error.message);
  }
});

//  delete 
router.post('/deleteblog', async (req, res) => {
  try {
    await blogRegister.deleteOne({ _id: req.body.id });
    res.redirect('/blogs'); 
  } catch (error) {
    res.status(400).send('Unable to delete blog');
    console.log(error.message);
  }
});


module.exports=router;