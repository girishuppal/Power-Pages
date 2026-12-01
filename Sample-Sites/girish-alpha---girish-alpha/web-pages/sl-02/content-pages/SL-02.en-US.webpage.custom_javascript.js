function test1() {
    console.log("This is JS - test1");
}

function test2() {
    console.log("This is JS - test2");
}

function test3() {
    console.log("This is JS - test3");
}

function B4Function() {
    console.log("Entering B4function");

    let onSuccess = (result) => {
        var data = JSON.parse(result.data);
        $("#placeholder1").text(data.text);
    }

    console.log("Shell Before");

    webapi.safeAjax({
    //shell.ajaxSafePost({
        type: "GET",
        url: "/_api/serverlogics/test",
        contentType: "application/json",
        success: onSuccess
    });

    console.log("Shell After");

}


$(document).ready(function () {
    // Your jQuery code here
    //$("#b1").addEventListenerr('click', test1);
    $("#b1").css({ "font-family": "Verdana" });
    $("#b1").on("click", test1);
    $("#b4").on("click", B4Function);


});