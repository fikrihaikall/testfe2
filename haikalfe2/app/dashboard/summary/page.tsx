'use client';

import { useEffect, useState } from 'react';

interface SummaryItem {
  product_id: number;
  product_name: string;
  owner_name: string | null;
}

export default function summary() {
    const [data, setData] = useState<SummaryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchData = async () => {
        try {
            const response = await fetch('/api/summary');
            if (!response.ok) throw new Error('Failed to fetch data');
            const result = await response.json();
            setData(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Unknown error');
        } finally {
            setLoading(false);
        }
        };

        fetchData();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div className="text-red-500">{error}</div>;
    return (
    <main className="min-h-screen bg-gradient-to-br from-white to-sky-100 p-8 text-gray-800 font-sans">
      <div className="relative overflow-x-auto">
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">ID</th>
              <th scope="col" className="px-6 py-3">Product Name</th>
              <th scope="col" className="px-6 py-3">Product Owner</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
                <tr key={item.product_id} className="hover:bg-gray-50">
                <td className="py-2 px-4 border">{item.product_id}</td>
                <td className="py-2 px-4 border">{item.product_name}</td>
                <td className="py-2 px-4 border">{item.owner_name || 'Unassigned'}</td>
                </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}