const supabaseUrl = "https://wscwzxykddzmziubnehm.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndzY3d6eHlrZGR6bXppdWJuZWhtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzMjc2MjAsImV4cCI6MjA4NjkwMzYyMH0.1yShDwfDcEX-Vn7c-FlbQo_TBBD298Kl8qVIhiQNbNA"

const client = supabase.createClient(supabaseUrl, supabaseKey);

let books = [];

async function loadBooks() {
    const { data, error } = await client
    .from("books")
    .select("*");

    if (error) {
        alert("Error loading books");
        console.log(error);
        return;
    }
    
    books = data;
    displayBooks(books);
}

function displayBooks(bookList) {
    const container = document.getElementById("bookContainer");
    container.innerHTML = "";

    if (bookList.length === 0) {
        container.innerHTML = "<p>No books found</p>";
        return;
    }

    bookList.forEach(book => {
        container.innerHTML += `
        <div style="border:1px solid #ccc; padding:10px; margin:10px;">
            <h3>${book.title}</h3>
            <p>Category: ${book.category}</p>
            <button onclick="alert('${book.description}')">
                Show Description
            </button>
        </div>
        `;
    });
}

function filterBooks() {
    const category = document.getElementById("categoryFilter").value;

    if (category === "all") {
        displayBooks(books);
    } else {
        const filtered = books.filter(book => book.category === category);
        displayBooks(filtered);
    }


}

async function logoutBtn() {
    await client.auth.signOut();
    window.location.href = "auth.html"
}

loadBooks();


