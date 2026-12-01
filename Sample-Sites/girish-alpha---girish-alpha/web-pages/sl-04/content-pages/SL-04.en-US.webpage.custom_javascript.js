
function callCF() {

    let onSuccess = (result) => {
        var data = JSON.parse(result.data);
        console.log("Data: " + data);
        console.table(data);
    }

    shell.ajaxSafePost({
        type: "POST",
        url: "/_api/serverlogics/sl-cloudflow",
        contentType: "application/json",
        success: onSuccess
    });
}

function callAF() {

    let onSuccess = (result) => {
        var data = JSON.parse(result.data);
        // console.log("Data: " + data);
        // console.table(data);
    }

    shell.ajaxSafePost({
        type: "GET",
        url: "/_api/serverlogics/sl-azurefunction",
        contentType: "application/json",
        success: onSuccess
    });


}


// function retrieve() {

//     let entity = document.getElementById('entity').value;
//     let id = document.getElementById('id').value

//     let onSuccess = (result) => {
//         var data = JSON.parse(result.data);
//         console.log("Data: " + data);
//         console.table(data);
//     }

//     shell.ajaxSafePost({
//         type: "GET",
//         url: "/_api/serverlogics/sl-dataverse?entity=" + entity + "&id=" + id,
//         contentType: "application/json",
//         success: onSuccess
//     });
// }


// function retrieveMultiple() {

//     let entity = document.getElementById('entity').value;
//     let param = document.getElementById('param').value;

//     alert(entity + "-" + param);

//     //Console.Log(entity + "-" + param);

//     let onSuccess = (result) => {
//         var data = JSON.parse(result.data);
//         console.log("Data: " + data);
//         console.table(data);
//     }

//     shell.ajaxSafePost({
//         type: "GET",
//         url: "/_api/serverlogics/sl-dataverse?entity=" + entity + "&param=" + param,
//         contentType: "application/json",
//         success: onSuccess
//     });
// }

// function create() {

//     let entity = document.getElementById('entity').value;
//     let rowdata = document.getElementById('rowdata').value;

//     let onSuccess = (result) => {
//         var data = JSON.parse(result.data);
//         console.log("Data: " + data);
//         console.table(data);
//     }

//     shell.ajaxSafePost({
//         type: "POST",
//         url: "/_api/serverlogics/sl-dataverse?entity=" + entity,
//         contentType: "application/json",
//         data: JSON.stringify(rowdata),
//         success: onSuccess
//     });
// }

// function putupdate() {

//     let entity = document.getElementById('entity').value;
//     let id = document.getElementById('id').value;
//     let rowdata = document.getElementById('rowdata').value;

//     let onSuccess = (result) => {
//         var data = JSON.parse(result.data);
//         console.log("Data: " + data);
//         console.table(data);
//     }

//     shell.ajaxSafePost({
//         type: "PUT",
//         url: "/_api/serverlogics/sl-dataverse?entity=" + entity + "&id=" + id,
//         contentType: "application/json",
//         data: JSON.stringify(rowdata),
//         success: onSuccess
//     });
// }

// function deleteRecord() {

//     let entity = document.getElementById('entity').value;
//     let id = document.getElementById('id').value;

//     let onSuccess = (result) => {
//         var data = JSON.parse(result.data);
//         console.log("Data: " + data);
//         console.table(data);
//     }

//     console.log("Shell Before");

//     shell.ajaxSafePost({
//         type: "DELETE",
//         url: "/_api/serverlogics/sl-dataverse?entity=" + entity + "&id=" + id,
//         contentType: "application/json",
//         success: onSuccess
//     });

//     console.log("Shell After");
// }