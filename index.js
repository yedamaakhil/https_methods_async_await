/**  GET ***/

// async function getData(){
//     let res = await fetch("http://localhost:3000/products");
//     try{
//         if(!res.ok){
//             throw new Error("Something went wrong");
//         }
//         let data = await res.json();
//         data.forEach(obj=>{
//             console.log(obj)
//         });
//     }
//         catch (error){
//             console.log(error);
//         }
// }
// getData();






/****   DELETE   ****/

// async function getData() {
    
//     let data = await fetch("http://localhost:3000/products/4",{"method":"DELETE"});

//     try {
//         if(!data.ok){
//             throw new Error("Not Deleted");
//         }
//         console.log(data.status,data.statusText);
        
//     } catch (error) {
//         console.log(error.message);
        
//     }
// }
// getData();







/****   POST   ****/


// async function getData() {
    
//     let data = await fetch("http://localhost:3000/products",
//         {"method":"POST",

//         "headers":{
//             "Content-Type":"application/json"
//         },

//         "body":JSON.stringify({

//             "id":"5",
//             "name":"Truck"

//         })
//     });

//     try {
//         if(!data.ok){
//             throw new Error("Not Posted");
//         }
//         console.log(data.status,data.statusText);
        
//     } catch (error) {
//         console.log(error.message);
        
//     }
// }
// getData();








/****  PUT   ****/


// async function getData() {
    
//     let data = await fetch("http://localhost:3000/products/5",
//         {"method":"PUT",

//         "headers":{
//             "Content-Type":"application/json"
//         },

//         "body":JSON.stringify({

//             "id":"5",
//             "name":"Aeroplane"

//         })
//     });

//     try {
//         if(!data.ok){
//             throw new Error("Not Posted");
//         }
//         console.log(data.status,data.statusText);
        
//     } catch (error) {
//         console.log(error.message);
        
//     }
// }
// getData();








/****  PATCH   ****/


// async function getData() {
    
//     let data = await fetch("http://localhost:3000/products/5",
//         {"method":"PATCH",

//         "headers":{
//             "Content-Type":"application/json"
//         },

//         "body":JSON.stringify({

//             "id":"5",
//             "name":"Truck"

//         })
//     });

//     try {
//         if(!data.ok){
//             throw new Error("Not Posted");
//         }
//         console.log(data.status,data.statusText);
        
//     } catch (error) {
//         console.log(error.message);
        
//     }
// }
// getData();








/*****  DELETE ALL   *****/


// async function getData() {
    
//     let data = await fetch("http://localhost:3000/products",
//         {"method":"GET"});

//     try {
//         if(!data.ok){
//             throw new Error("Not Deleted");
//         }
//         let products = await data.json();
//         for(let product of products){
//            let del = await fetch(`http://localhost:3000/products/${product.id}`,{"method":"DELETE"})
//                 if(del.ok){
//                     console.log(del.status,del.statusText);
//                 }
//         }        
//     } catch (error) {
//         console.log(error.message);
        
//     }
// }
// getData();










/*****   POST ALL  *****/

// let products = [

//     {
//         "id":"1",
//         "name":"Car"
//     },
//     {
//         "id":"2",
//         "name":"Bike"
//     },
//     {
//         "id":"3",
//         "name":"Bus"
//     },
//     {
//         "id":"4",
//         "name":"Cycle"
//     },
//     {
//         "id":"5",
//         "name":"Truck"
//     }

// ]

// async function getData() {
    
//     try {
//         for(let product of products){
//             let res = await fetch("http://localhost:3000/products",
//             {"method":"POST",

//                 "headers":{
//                     "Content_Type":"application/json"
//                 },
//                 "body":JSON.stringify(product)
//             }); 
//             if(res.ok){
//                 console.log(res.status,res.statusText)
//             }    
//         }
//     } catch (error) {
//         console.log(error.message);
        
//     }
// }
// getData();