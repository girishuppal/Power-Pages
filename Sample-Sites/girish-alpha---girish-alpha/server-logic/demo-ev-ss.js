function get(){


    let sitesettings = Server.SiteSetting.Get("OnlineDomains");
    let car = Server.EnvironmentVariable.Get("gpl_GIRISHFAVCAR");
    let os = Server.EnvironmentVariable.Get("gpl_girishfavos");


    return JSON.stringify({ 
        sitesettings01: sitesettings,
        car01: car,
        os01:os
    })

}