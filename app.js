const express = require("express"); 
const bodyparser = require("body-parser");
const request = require("request");
const path = require("path");
const https = require("https");

const app = express();

app.use(express.static("public"))

// Middleware (optional for parsing form data later)
app.use(bodyparser.urlencoded({ extended: true }));

// Route to serve signup.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "signup.html"));
});

app.post("/", function(req,res){

    const firstName = req.body.fName;
    const lastName= req.body.lName;
    const email = req.body.email;

    console.log(firstName, lastName ,email);
    
    var data = {
        members: [
            {
                email_address: email,
                status: "subscribed",
                merge_fields: {
                    FNAME: firstName,
                    LNAME: lastName
                }
            }
        ]
    };

    const jsonData = JSON.stringify(data);

    const url = "https://us16.api.mailchimp.com/3.0/lists/f323cc058e"; 

    const options = {
        method: "POST",
        auth: "imran:c90ab5daca623d1be3089973f27ef867-us16" 
    };

const request = https.request(url, options, function (response) {
  if (response.statusCode === 200) {
    res.sendFile(__dirname + "/success.html");
  } else {
    res.sendFile(__dirname + "/failure.html");
  }

  response.on("data", function (data) {
    console.log(JSON.parse(data.toString()));
  });
});

    request.write(jsonData);
    request.end();

})


app.post("/failure",function(req,res){
      res.redirect("/")
})

// Start server
app.listen(process.env.PORT|| 3000, function () {
  console.log(" Server is running on");
});


//API KEY
// c90ab5daca623d1be3089973f27ef867-us16

//audienceid
// f323cc058e
