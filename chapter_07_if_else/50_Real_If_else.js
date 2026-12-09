// let a = 20;
// if (a >= 18) {
//     console.log("You can vote");
// } else {
//     console.log("You cannot vote");
// }

let isLoggedIn = false;
let userRole = "editor";
let admin, editor;
if (isLoggedIn) {
    if (userRole === "admin") {
        console.log("admin can do all the things");
    } else if (userRole === "editor") {
        console.log("editor can edit it ");
    } else if (userRole === "viewer") {
        console.log("viewer can just can see ");

    } else {
        console.log("Not authorised");
    }
} else {
    console.log("Your are not logged in ");
}