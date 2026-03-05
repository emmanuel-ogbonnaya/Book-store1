const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndzY3d6eHlrZGR6bXppdWJuZWhtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzMjc2MjAsImV4cCI6MjA4NjkwMzYyMH0.1yShDwfDcEX-Vn7c-FlbQo_TBBD298Kl8qVIhiQNbNA"
const supabaseUrl = "https://wscwzxykddzmziubnehm.supabase.co"

const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

function showSignup() {
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("registerForm").classList.add("hidden");
}

function showLogin() {
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("registerForm").classList.remove("hidden");
}

async function register() {
    const firstname = document.getElementById("registerName").value;
    const lastname = document.getElementById("registerName2").value;
    const username = document.getElementById("registerUser").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;

    const { error } = await supabaseClient.auth.signUp({
        email,
        password,
        options : {
            data : {
                username : username,
                firstname : firstname,
                lastname : lastname,
            }
        }
    });

    if (error) {
        document.getElementById("registerError").textContent = error.message;
    } else {
        alert("Check your email to confirm your account.");
        showLogin();
    }
}

async function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPass").value;

    const { data, error } = await supabaseClient.auth.signInWithPassword({
    email,
    password,
});

    if (error) {
    document.getElementById("loginError").textContent = error.message;
    } else {
    window.location.href = "index.html";
    }
}

async function logout() {
    await supabaseClient.auth.signOut();
    showLogin();
}

window.addEventListener("DOMContentLoaded", async () => {
    const { data: { session } } = await supabaseClient.auth.getSession();
    if (session) {
        window.location.href = "index.html"
    }
}) 

