function get(){
    try{

        //let user = Server.User;

        let lastName = Server.User.lastname;
        let email = Server.User.emailaddress1;





        return JSON.stringify({ LASTNAME: lastName, MYEMAIL: email  })


    }
    catch(err){
        return JSON.stringify({ error: "Error 001", errmessage: err.message })
    }

}