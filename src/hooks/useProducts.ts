import { useState, useEffect } from 'react';
import { Product, products as localProducts } from '../data/products';

const API_BASE = import.meta.env.VITE_API_URL || '';

export const useProducts = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const res = await fetch(`${API_BASE}/api/products`);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            setProducts(data);
        } catch {
            // Fallback: data produk lokal (source of truth). /api/products tidak ada di hosting static.
            setProducts(localProducts);
            setError(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return { products, loading, error, refresh: fetchProducts };
};