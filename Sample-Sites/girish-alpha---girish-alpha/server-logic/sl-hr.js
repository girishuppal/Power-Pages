function get() {

    try {

        let x = "Hello World";
        let y = "Beautiful Day !";

        return JSON.stringify({ status: "Good", business: x1, sum: y })
    }

    catch (err) {


        Server.Logger.Error("Error occured at code");
        return JSON.stringify({ status: "Error", message: "Please check code error", err: err.message });

    }
}