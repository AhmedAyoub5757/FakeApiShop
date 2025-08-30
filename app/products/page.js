import Filters from "./Filters";
import Image from "next/image";

export default async function ProductsPage({searchParams}) {
    const search = searchParams.search || '';
    const category = searchParams.category || 'all';
    const sort = searchParams.sort || 'none';

    let url = 'https://fakestoreapi.com/products';

    if(category !== 'all'){
        url += `/category/${category}`;
    }

    const res = await fetch(url);
    let data = await res.json();

    console.log("Data:", data);

    if(search){
        data = data.filter((f)=> f.title.toLowerCase().includes(search.toLowerCase()));
    }

    if (sort === 'price_asc'){
        data = data.sort((a,b)=> a.price - b.price);
    }
    else if (sort === 'price_desc')
    {
        data = data.sort((a,b)=> b.price - a.price);
    }
    return (
        <>
        <h1>Products</h1>
        <Filters search={search} sort={sort} category={category} />
        <ul>
            {data.map((p)=> (
            <li key={p.id}>
                {/* <Image src={p.image} alt={p.title} width={300} height={300}/> */}
                <h3>{p.title}</h3>
                <p>${p.price}</p>
                <p>{p.description}</p>
                <p>{p.category}</p>
            </li>
           ) )}
        </ul>
        </>
    )




}