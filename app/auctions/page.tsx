"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Auction = {
  id: number;
  title: string;
  current_price: number;
  status: "PENDING" | "ACTIVE" | "CLOSED";
};

export default function AuctionsPage() {
  const router = useRouter();
  const [auctions, setAuctions] = useState<Auction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAuctions = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/auctions");
        if (!res.ok) throw new Error("Erreur lors du chargement des enchères");
        const data: Auction[] = await res.json();
        setAuctions(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAuctions();
  }, []);

  const handleClick = (auction: Auction) => {
    if (auction.status === "ACTIVE") {
      router.push(`/auctions/${auction.id}`);
    } else {
      alert("⏳ Cette enchère n’a pas encore démarré !");
    }
  };

  if (loading)
    return (
      <main className="min-h-screen flex items-center justify-center text-gray-700">
        Chargement des enchères...
      </main>
    );

  if (error)
    return (
      <main className="min-h-screen flex items-center justify-center text-red-600">
        {error}
      </main>
    );

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
          📜 Liste des enchères
        </h1>

        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 rounded-lg">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="text-left px-6 py-3 text-gray-700 font-semibold">
                  Titre
                </th>
                <th className="text-left px-6 py-3 text-gray-700 font-semibold">
                  Prix actuel
                </th>
                <th className="text-left px-6 py-3 text-gray-700 font-semibold">
                  Statut
                </th>
              </tr>
            </thead>

            <tbody>
              {auctions.map((auction) => (
                <tr
                  key={auction.id}
                  onClick={() => handleClick(auction)}
                  className={`transition-all duration-200 border-b cursor-pointer ${
                    auction.status === "PENDING"
                      ? "bg-gray-50 hover:bg-gray-100 cursor-not-allowed opacity-70"
                      : "hover:bg-blue-50"
                  }`}
                >
                  <td className="px-6 py-4 text-gray-800 font-medium">
                    {auction.title}
                  </td>
                  <td className="px-6 py-4 text-gray-700">
                    {auction.current_price} €
                  </td>
                  <td className="px-6 py-4 font-semibold">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        auction.status === "ACTIVE"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {auction.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          Cliquez sur une enchère{" "}
          <span className="font-semibold text-green-600">ACTIVE</span> pour voir les détails.
        </p>
      </div>
    </main>
  );
}
