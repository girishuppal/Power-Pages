function callCF(){

    alert('Hello CF');

    let onSuccess = (result) =>{
        var data = JSON.parse(result.data);
        console.table(data);
    }

    shell.ajaxSafePost({
        type: "POST",
        url: "/_api/serverlogics/demo-cloudflow",
        contentType: "application/json",
        success: onSuccess
    });
}




function callAF(){

    let onSuccess = (result) =>{
        var data = JSON.parse(result.data);
        console.table(data);
    }

    shell.ajaxSafePost({
        type: "GET",
        url: "/_api/serverlogics/demo-azurefunction",
        contentType: "application/json",
        success: onSuccess
    });


}



function retrievemultiple(){

    let entity = document.getElementById('entity').value;
    let param = document.getElementById('param').value;

    let onSuccess = (result) =>{
        var data = JSON.parse(result.data);
        console.table(data);
    }

    shell.ajaxSafePost({

        type: "GET",
        url: "/_api/serverlogics/demo-dataverse?entity=" + entity + "&param=" + param,
        contentType: "application/json",
        success: onSuccess
    });

}



function update() {

    let entity = document.getElementById('entity').value;
    let id = document.getElementById('id').value;
    let rowdata = document.getElementById('data').value;

    let onSuccess = (result) => {
        var data =JSON.parse(result.data);
        console.log(data);
    }


    shell.ajaxSafePost({
        type: "PUT",
        url: "/_api/serverlogics/demo-dataverse?entity=" + entity + "&id=" + id,
        contentType: "application/json",
        data: JSON.stringify(rowdata),
        success: onSuccess
    });


}



function deleterecord() {

    let entity = document.getElementById('entity').value;
    let id = document.getElementById('id').value;

    alert(entity + id);

    let onSuccess = (result) => {
        var data = JSON.parse(result.data);
        console.table(data);
    }

    shell.ajaxSafePost({
        type: "DELETE",
        url: "/_api/serverlogics/demo-dataverse?entity=" + entity + "&id=" + id,
        contentType: "application/json",
        success: onSuccess
    });
}



function create() {

    let entity = document.getElementById('entity').value;
    let data = document.getElementById('data').value;

    let onSuccess = (result) => {
        var data = JSON.parse(result.data);
        console.table(data);
    }


    alert(entity + "-" + data);

    shell.ajaxSafePost({
        type: "POST",
        url: "/_api/serverlogics/demo-dataverse?entity=" + entity,
        contentType: "application/json",
        data: JSON.stringify(data),
        success: onSuccess
    });


}


function retrieve() {

    let entity = document.getElementById('entity').value;
    let id = document.getElementById('id').value;

    alert(entity + "-" + id);

    let onSuccess = (result) => {
        var data = JSON.parse(result.data);
        console.table(data);
    }

    shell.ajaxSafePost({
        type: "GET",
        url: "/_api/serverlogics/demo-dataverse?entity=" + entity + "&id=" + id,
        contentType: "application/json",
        success: onSuccess
    });

}