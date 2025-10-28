// src/services/bookService.js
const BASE_URL = "https://openlibrary.org/search.json";

export async function fetchBooksByTitle(title) {
  try {
    const response = await fetch(`${BASE_URL}?title=${encodeURIComponent(title)}`);
    if (!response.ok) throw new Error("Network error");
    const data = await response.json();
    return data.docs;
  } catch (error) {
    console.error("Error fetching books:", error);
    throw error;
  }
}
