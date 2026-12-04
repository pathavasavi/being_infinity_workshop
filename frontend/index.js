var users=[
    {
        "name":"Ravi",
        "gender":"Male",
        "image":"john.jpg"
    },
    {
        "name":"Priya",
        "gender":"Female",
        "image":"priya.jpg"
    }
]
var currid=0;
function toggleuser(){
    currid=(currid+1)%users.length;
    var userimg=document.getElementById("user-image");
    var username=document.getElementById("user-name");
    var usergen=document.getElementById("user-gender");

    userimg.src=users[currid].image;
    username.innerHTML=users[currid].name;
    usergen.innerHTML=users[currid].gender;
}

function randomuser(){
    fetch("https://randomuser.me/api")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        var userimg=document.getElementById("user-image");
        var username=document.getElementById("user-name");
        var usergen=document.getElementById("user-gender");

        userimg.src = data.results[0].picture.large;
        username.innerHTML=data.results[0].name.first + " "+data.results[0].name.last;
        usergen.innerHTML=data.results[0].gender;
    })
    .catch( function(err){
        console.log(err);
    })
}

function myrandomuser(){
    fetch("/api/users/randomuser")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        var userimg=document.getElementById("user-image");
        var username=document.getElementById("user-name");
        var usergen=document.getElementById("user-gender");

        userimg.src=data.image;
        username.innerHTML=data.name;
        usergen.innerHTML=data.gender;
    })
    .catch( function(err){
        console.log(err);
    })
}