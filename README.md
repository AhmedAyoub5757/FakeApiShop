📦 Products Filter App (Next.js)

A simple Next.js App Router project that demonstrates how to implement:

🔍 Search (by product title)

🏷️ Filter by Category

↕ Sort by Price

⚡ Hybrid Rendering → Server Components fetch & filter data, Client Components handle UI controls

Data is fetched from the Fake Store API
.

🚀 Features

Uses Next.js 13+ App Router

Implements URL-based filters with searchParams

Fully SEO-friendly (filters applied server-side)

Responsive grid layout with TailwindCSS

Shareable URLs (filters persist in the query string)

Example:

/products?search=shirt&category=men's clothing&sort=price_desc

📂 Project Structure

app/
 ├── products/
 │    ├── page.js        # Server Component → fetches & filters products
 │    ├── Filters.js     # Client Component → UI for search, category, sort



⚙️ Installation & Setup

Clone the repository:
git clone https://github.com/your-username/products-filter-app.git
cd products-filter-app

Install dependencies:
npm install

Run the dev server:
npm run dev

Open http://localhost:3000/products in your browser.

🖼️ UI Overview

Search Bar → Filters products by title (live search).

Category Dropdown → Filters by category (electronics, jewelery, men's clothing, women's clothing).

Sort Dropdown → Sorts products by price ascending or descending.

Products Grid → Responsive, shows image, title, and price.

🔧 Tech Stack

Next.js 13+ (App Router)

React

Tailwind CSS

Fake Store API

📌 Notes

Filtering & sorting logic runs on the server component (page.js) for performance and SEO.

The client component (Filters.js) handles interactivity and updates searchParams in the URL.

Only the /products route is implemented.

📜 License

This project is open-source and free to use.

Ahmed Ayoub