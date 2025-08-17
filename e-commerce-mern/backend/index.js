const port = 4000;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const cors = require("cors");

app.use(express.json())
app.use(cors());

mongoose.connect("mongodb+srv://santhosh:santhokowsi10112005@cluster0.4ayqq.mongodb.net/e-commerce").then(()=> {
    console.log("connected");
})

app.get("/",(req,res)=> {
    res.send("Express App is Running")
})

const storage = multer.diskStorage({
    destination: './upload/images',
    filename:(req,file,cb)=>{
        return cb(null,`${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
    }

})
const upload = multer({storage:storage})

app.use('/images',express.static('upload/images'))

app.post("/upload",upload.single('product'),(req,res)=> {
    res.json({
        success:1,
        image_url:`http://localhost:${port}/images/${req.file.filename}`
    })
})

const Product = mongoose.model('product',{
    id: {
        type:Number,
        require:true
    },
    name: {
        type:String,
        require:true
    },
    image: {
        type:String,
        require:true
    },
    category: {
        type:String,
        require:true
    },
    new_price: {
        type:Number,
        require:true
    },
    old_price: {
        type:Number,
        require:true
    },
    date: {
        type:Date,
        default:Date.now
    },
    available: {
        type:Boolean,
        default:true
    }
})

app.post('/addproduct',async (req,res)=> {
    let id;
    let products = Product.find({})
    if(product.length>0) {
        const last = products.slice(-1)
        const last1 = last[0]
        id = last1.id+1
    } else {
        id = 1
    }
    const product = new Product(
        {
            id:id,
            name:req.body.name,
            image:req.body.image,
            category:req.body.category,
            new_price:req.body.new_price,
            old_price:req.body.old_price,
        }
    )
    console.log(product)
    await product.save();
    console.log("saved");

    res.json({
        success:true,
        name:req.body.name
    })

})

//remove product
app.post('/removeproduct',async (req,res) => {
    await Product.findOneAndDelete({id:req.body.id});
    console.log("removed");
    res.json({
        success:1,
        name:req.body.name
    })
})
//api for getting all products
app.get('allproduct' ,async (req,res) => {
    let products = await Product.find({});
    console.log("All Products Fetched");
    res.send(products);
})

app.listen(port,(error)=> {
    if(!error) {
        console.log("server is running on the port "+port);
    } else {
        console.log("Error: ",error);
    }
})

