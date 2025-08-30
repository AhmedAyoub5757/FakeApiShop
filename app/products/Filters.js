"use client"
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import styles from "./filters.module.css";

export default function Filters({search, sort, category}){

    const router = useRouter();
    const searchParams = useSearchParams();

    const updateParam = (key, value) =>{
        const params = new URLSearchParams(searchParams.toString());

        if(value === 'all' || value === '' || value === 'none'){
            params.delete(key);
        }
        else{
            params.set(key, value)
        }

        router.push(`/products?${params.toString()}`);
    }

    return(
        <div className={styles.filtersContainer}>
            <span className={styles.filtersTitle}>Filters</span>
            <input 
                type="text" 
                placeholder="Search products..." 
                defaultValue={search}
                className={styles.filtersInput}
                onChange={(e)=> updateParam("search", e.target.value)} 
            />
            <select 
                defaultValue={category}
                className={styles.filtersSelect}
                onChange={(e)=> updateParam("category", e.target.value)}
            >
                <option value="all">All categories</option>
                <option value="electronics">Electronics</option>
                <option value="jewelery">Jewelry</option>
                <option value="men's clothing">Men's clothing</option>
                <option value="women's clothing">Women's clothing</option>
            </select>
            <select
                defaultValue={sort}
                className={styles.filtersSelect}
                onChange={(e)=> updateParam("sort", e.target.value)}>
                <option value="none">Default</option>
                <option value="price_asc">Price ↑</option>
                <option value="price_desc">Price ↓</option>
            </select>

            </div>
    )
}