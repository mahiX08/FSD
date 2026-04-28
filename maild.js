const nm=require("nodemailer")
var transport=nm.createTransport({
    host:"smtp.gmail.com",
    port:465,
    auth:{user:"mahidkadia@gmail.com",
        pass:"abcd efgh powt resn"
    }

});
var mailob={from:"mahidkadia@gmail.com",
    to:"mahikadia08@gmail.com",
    subject:"testEmail",
    text:"hello world",
    html:"<h1 style='color:red'>hello from mail🤩</h1>"
}

transport.sendMail(mailob,(err,info)=>{
    if(err){
        console.error(err);

    }
    else{
        console.log(info)
    }
});
