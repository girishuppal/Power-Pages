

function callServerLogic(){

    let onSuccess = (result) =>{
        var data = JSON.parse(result.data);
        console.table(data);
    }


    shell.ajaxSafePost({
        type:  "GET",
        url: "/_api/serverlogics/demo-logger",
        contentType: "application/json",
        success: onSuccess
    });
}