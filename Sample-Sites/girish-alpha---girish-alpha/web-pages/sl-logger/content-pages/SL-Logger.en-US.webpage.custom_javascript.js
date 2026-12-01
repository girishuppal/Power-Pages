function callServerLogic() {

    console.log("In server logic function");
    let onSuccess = (result) => {
        var data = JSON.parse(result.data);
        console.table(data);
        $("#gir").text(data.two);
    }
    shell.ajaxSafePost({
        type: "GET",
        url: "/_api/serverlogics/test-11Sep2026",
        contentType: "application/json",
        success: onSuccess
    });
      console.log("Out server logic function");
}