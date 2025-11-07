"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Auction = {
  id: number;
  title: string;
  current_price: number;
  status: "PENDING" | "ACTIVE" | "CLOSED";
  description?: string;
};

export default function AuctionDetail() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [auction, setAuction] = useState<Auction | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchAuction = async () => {
      try {
        const res = await fetch(`http://localhost:4000/api/auctions/${id}`);
        if (!res.ok) throw new Error("Erreur lors du chargement de l'enchère");
        const data: Auction = await res.json();
        setAuction(data);
      } catch (err: any) {
        setError(err.message || "Erreur inconnue");
      } finally {
        setLoading(false);
      }
    };

    fetchAuction();
  }, [id]);

  if (loading)
    return (
      <main className="p-8 bg-gray-50 min-h-screen flex items-center justify-center">
        Chargement de l'enchère...
      </main>
    );

  if (error)
    return (
      <main className="p-8 bg-gray-50 min-h-screen flex items-center justify-center text-red-600">
        {error}
      </main>
    );

  if (!auction)
    return (
      <main className="p-8 bg-gray-50 min-h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-semibold text-gray-700">Enchère introuvable</h1>
        <button
          onClick={() => router.push("/auctions")}
          className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Retour à la liste
        </button>
      </main>
    );

  return (
    <main className="p-8 bg-gradient-to-br from-gray-100 to-gray-200 min-h-screen">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg transition hover:shadow-2xl">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">{auction.title}</h1>

        <div className="flex justify-between items-center mb-4">
          <p className="text-xl font-semibold text-gray-700">
            Prix actuel : <span className="text-blue-600">{auction.current_price} €</span>
          </p>
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              auction.status === "ACTIVE"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {auction.status}
          </span>
        </div>

        <p className="text-gray-600 leading-relaxed">{auction.description}</p>

        <div className="mt-8 flex justify-end">
          <button
            onClick={() => router.push("/auctions")}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
          >
            ← Retour
          </button>
        </div>
      </div>
    </main>
  );
}
