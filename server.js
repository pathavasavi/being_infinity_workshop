const express=require("express");
const app=express();
const port = process.env.PORT || 3000;
app.use(express.json())
app.use(express.static("frontend"));
var users=[
    {   
        "id":1,
        "name":"Ravi",
        "gender":"Male",
        "image":"john.jpg"
    },
    {   
        "id":2,
        "name":"Priya",
        "gender":"Female",
        "image":"priya.jpg"
    }
]

var nextIdx=3;

function findindx(id){
    for(var i=0;i<users.length;i++){
        if(users[i].id===id)
            return i;
    }
    return -1;
}

app.get("/api/users",function(req, res){
    return res.status(200).json(users);
})
app.get("/api/users/randomuser",function(req,res){
    if(users.length === 0){
        return res.status(404).json({
            message: "No users found"
        });
    }
    var randomindx=Math.floor(Math.random()*users.length);
    return res.json(users[randomindx]);
})
app.get("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findindx(id)
    if(index==-1){
        return res.status(404).json({
            "message":"User not found with id: "+id
        });
    }
    return res.json(users[index]);
})

app.post("/api/users",function(req,res){
    if(!req.body.name || !req.body.gender){
        return res.status(400).json({
            "message":"name and gender are mandatory to create a new user"
        });
    }
    var newUser={
        "id" : nextIdx++,
        "name" : req.body.name,
        "gender" : req.body.gender,
        "image" : req.body.image,
    }
    users.push(newUser);
    return res.status(201).json({
        "message":"new user is created",
        "createduser":newUser
    })
})

app.patch("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findindx(id)
    if(index==-1){
        return res.status(404).json({
            "message":"User not found with id: "+id
        });
    }
    if(req.body.name) users[index].name=req.body.name;
    if(req.body.gender) users[index].gender=req.body.gender;
    if(req.body.image) users[index].image=req.body.image;
    res.status(200).json({
        message: "User updated successfully",
        user: users[index]
    });
})

app.delete("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findindx(id)
    if(index==-1){
        return res.status(404).json({
            "message":"User not found with id: "+id
        });
    }
    var deletedUser = users.splice(index, 1)[0];
    res.json({
        message: "User deleted successfully",
        user: deletedUser
    });
})

app.listen(port, function(){
    console.log("Server is running on: http://localhost:" + port);
});