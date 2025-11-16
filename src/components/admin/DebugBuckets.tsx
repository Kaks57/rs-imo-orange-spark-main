import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

interface Bucket {
  id: string;
  name: string;
}

const DebugBuckets = () => {
  const [buckets, setBuckets] = useState<Bucket[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase.storage.listBuckets();
      if (error) {
        console.error("Error listing buckets:", error);
        setError(error.message);
      } else {
        console.log("Buckets:", data);
        setBuckets(data as Bucket[]);
      }
    };
    load();
  }, []);

  return (
    <div className="p-4 border rounded-md mt-4 bg-neutral-900 text-white">
      <h2 className="font-bold mb-2">Debug buckets Supabase</h2>
      {error && <p className="text-red-400 text-sm">Erreur : {error}</p>}
      {buckets.length === 0 && !error && (
        <p className="text-sm text-gray-400">Aucun bucket trouvé.</p>
      )}
      <ul className="text-sm">
        {buckets.map((b) => (
          <li key={b.id}>
            id: <code>{b.id}</code> — name: <code>{b.name}</code>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DebugBuckets;
