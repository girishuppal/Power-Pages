function get(){

    Server.Logger.Log("Log ABCD");
    Server.Logger.Error("Error ABCD");
    Server.Logger.Warn("Warning ABCD");
    return JSON.stringify({ one: "un", two: "dos", three: "tres" });
}