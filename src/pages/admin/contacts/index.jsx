import { useEffect, useState } from "react";
import { getContacts, deleteContact } from "../../../_services/contacts";

export default function AdminContacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    const fetchContacts = async () => {
      try {
        const data = await getContacts();
        setContacts(data.data || []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchContacts();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Hapus pesan ini?")) {
      await deleteContact(id);
      setContacts(contacts.filter((c) => c.id !== id));
    }
  };

  if (loading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  return (
    <section className="bg-gray-50 dark:bg-gray-900 p-3 sm:p-5">
      <div className="bg-white dark:bg-gray-800 relative shadow-md sm:rounded-lg overflow-hidden">
        <div className="p-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Pesan Masuk
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Total: {contacts.length} pesan
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-400 uppercase bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">No. Telepon</th>
                <th className="px-4 py-3">Pesan</th>
                <th className="px-4 py-3">Tanggal</th>
                <th className="px-4 py-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((contact) => (
                <tr key={contact.id} className="border-b dark:border-gray-700">
                  <td className="px-4 py-3">{contact.name}</td>
                  <td className="px-4 py-3">{contact.email}</td>
                  <td className="px-4 py-3">{contact.phone || "-"}</td>
                  <td className="px-4 py-3 max-w-xs truncate">{contact.message}</td>
                  <td className="px-4 py-3">{new Date(contact.created_at).toLocaleDateString("id-ID")}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => handleDelete(contact.id)} className="text-red-600 hover:text-red-800">
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
              {contacts.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-4">Belum ada pesan</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}