
function get() {
    try {

        let user = Server.User;
        let fullname = Server.User.fullname;
        let roles = Server.User.Roles;
        let email = Server.User.emailaddress1;

        // Server.Logger.log("LastName: ", Server.User.lastname);
        // Server.Logger.log("email: ", Server.User.emailaddress1);
        

        return JSON.stringify({ status: "success", method: "GET", user: user,  fullname: fullname, roles: roles, email: email });
    } catch (err) {
        Server.Logger.Error("GET failed: " + err.message);
        return JSON.stringify({ status: "error", method: "GET", message: err.message });
    }
}

