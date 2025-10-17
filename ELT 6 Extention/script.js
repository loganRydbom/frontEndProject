console.log("Willkommen in der JS-Datei")

// Wrap test code in an async function
async function runHashTest() {
    console.log("[BEGIN HASH TEST]");
    const salt = randomHexSalt();
    console.log("Salt:", salt);
    const hash = await hashPassword("CyberRocks123", salt);
    console.log("Hash:", hash);
    const hash2 = await hashPassword("MyPassword!", salt);
    console.log(hash2);
    console.log("[CONCLUDED HASH TEST]");
}

// Run the test
runHashTest();

async function hashPassword(password, salt) {
    const encoder = new TextEncoder();                 
    const data = encoder.encode(password + salt);      
    const hashBuffer = await crypto.subtle.digest("SHA-256", data); 
    const hashArray = Array.from(new Uint8Array(hashBuffer));   
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;                                  
}
function randomHexSalt(bytes = 16) {
    const arr = new Uint8Array(bytes);
    crypto.getRandomValues(arr);
    return Array.from(arr).map(b => b.toString(16).padStart(2, "0")).join("");
}

async function createAccount() {
    // Grab the input from the appropriate fields
    let username = document.getElementById("createUsername").value;
    let password = document.getElementById("createPassword");
    let validPassword = document.getElementById("passwordVerify");
    let image = document.getElementById("fileChooser").value;
    localStorage.setItem("image", image)
    // Encrypts the password (probably going with Caesar or Binary)
    console.log(username, password.value, validPassword.value);
    // Store to local storage (if the form is valid)
    if (validPassword.value == password.value && password.value != '') {
        localStorage.setItem("username", username);
        let salt = randomHexSalt();
        localStorage.setItem("salt", salt);
        localStorage.setItem("password", await hashPassword(password.value, salt))
        location.replace("../index.html")
    } else {
        alert("Your username or Password is not valid. Please try again.")
        password.value = '';
        validPassword.value = '';
    }
}
async function login() {
    // Grab the attempted username/password
    let loginUsername = document.getElementById("loginUser").value;
    let loginPassword = document.getElementById("loginPass").value;
    // Encrypts password with same algoritm as creating account
    let salt = localStorage.getItem("salt");
    loginPassword = await hashPassword(loginPassword, salt);
    // Grabs the storedUsername and storedPassword from local storage
    let storedUser = localStorage.getItem("username");
    let storedPass = localStorage.getItem("password");
    // Checks both fields
    if (loginUsername != storedUser) {
        alert("Your username is incorrect. Please create an account.");
    } else if (loginPassword != storedPass) {
        alert("Your password is incorrect");
    } else {
        // If both match, go to page automation.html
        location.replace("automation.html")
    }
}

function automation() {
    // Gets input from both fields
    let base = document.getElementById("num1").value;
    let exponent = document.getElementById("power").value;
    let output = document.getElementById("primaryOutput");
    // Calculates, and displays the answer
    localStorage.setItem("equation", `${base} ^ ${exponent}`);

    if (base == "" || base == "") {
        alert("Please fill out the fields before continuing.")
    } else {
        output.innerHTML = "Output: " + (base ** exponent)
        localStorage.setItem("output", (base ** exponent))
    }
    updateTable();
}

function updateTable() {
    // Update Inputs
    let input1 = document.getElementById("input1");
    let input2 = document.getElementById("input2");
    let input3 = document.getElementById("input3");
    let input4 = document.getElementById("input4");
    let input5 = document.getElementById("input5");

    input5.innerHTML = input4.innerHTML;
    input4.innerHTML = input3.innerHTML;
    input3.innerHTML = input2.innerHTML;
    input2.innerHTML = input1.innerHTML;
    input1.innerHTML = localStorage.getItem("equation");

    // Update Outputs
    let output1 = document.getElementById("output1");
    let output2 = document.getElementById("output2");
    let output3 = document.getElementById("output3");
    let output4 = document.getElementById("output4");
    let output5 = document.getElementById("output5");

    output5.innerHTML = output4.innerHTML;
    output4.innerHTML = output3.innerHTML;
    output3.innerHTML = output2.innerHTML;
    output2.innerHTML = output1.innerHTML;
    output1.innerHTML = localStorage.getItem("output");

}
