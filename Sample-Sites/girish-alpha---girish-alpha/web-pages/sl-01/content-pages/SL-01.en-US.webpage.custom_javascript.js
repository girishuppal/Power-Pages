

function JPHAPI() {
    let onSuccess = (result) => {
        var data = JSON.parse(result.data);
        console.table(data);
        // $("#p1").text(data);
    }

    shell.ajaxSafePost({
        type: "GET",
        url: "/_api/serverlogics/sl-httpclient",
        contentType: "application/json",
        success: onSuccess
    });
}

function REQRESAPI() {
       let onSuccess = (result) => {
        var data = JSON.parse(result.data);
          console.table(data);
        //$("#p2").text(data[0].name);
    }

    shell.ajaxSafePost({
        type: "GET",
        url: "/_api/serverlogics/sl-httpclient",
        contentType: "application/json",
        success: onSuccess
    });

}
function FAKEAPI() {
     let onSuccess = (result) => {
        var data = JSON.parse(result.data);
        console.log("Hey:");
          console.table(data);
          console.log("Hey0:");
        //$("#p3").text(data[0].name);
    }

    shell.ajaxSafePost({
        type: "GET",
        url: "/_api/serverlogics/sl-httpclient",
        contentType: "application/json",
        success: onSuccess
    });

}

function GRAPHAPI() {
     let onSuccess = (result) => {
        var data = JSON.parse(result.data);
          console.table(data);
        //$("#p3").text(data[0].name);
    }

    shell.ajaxSafePost({
        type: "GET",
        url: "/_api/serverlogics/sl-graphapi",
        contentType: "application/json",
        success: onSuccess
    });

}

function CLOUDFLOW() {
     let onSuccess = (result) => {
        var data = JSON.parse(result.data);
          console.table(data);
        //$("#p3").text(data[0].name);
    }

    shell.ajaxSafePost({
        type: "POST",
        url: "/_api/serverlogics/sl-cloudflow",
        contentType: "application/json",
        success: onSuccess
    });

}