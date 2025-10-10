import React, { useState, useCallback, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import logo from "../../../public/logo.svg";
import { fetchShopItems } from "../../axios/index";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";

const MiddleBar = () => {
  const { t } = useTranslation("translation");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = useCallback(
    async (q = query) => {
      const trimmed = q.trim().toLowerCase();
      if (trimmed.length < 2) {
        setResults([]);
        return;
      }

      setLoading(true);
      try {
        const res = await fetchShopItems();
        const allItems = res.data;

        const filtered = allItems.filter((item) =>
          ["name", "manufacturer", "collection", "article", "color"].some(
            (field) =>
              item[field] &&
              item[field].toString().toLowerCase().includes(trimmed)
          )
        );

        setResults(filtered);
      } catch (err) {
        console.error(t("SearchError"), err);
        setResults([]);
      } finally {
        setLoading(false);
      }
    },
    [query]
  );


  return (
    <div className="bg-white border-b relative">
      <div className="container mx-auto flex items-center justify-between px-4 py-3 max-w-7xl gap-4">
        {/* ---------- ЛОГО ---------- */}
        <Link
          to="/"
          className="flex items-center flex-shrink-0"
        >
          <img
            src={logo}
            alt="DEMM"
            className="w-28 sm:w-36 md:w-40"
          />
        </Link>

        {/* ---------- ПОИСК ---------- */}
        <div className="flex-1 relative">
          <div className="flex border-2 border-[#213F74] rounded-lg overflow-hidden w-full">
            <input
              type="text"
              placeholder={t("Search")}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (e.target.value.trim().length > 1) {
                  handleSearch(e.target.value);
                } else {
                  setResults([]);
                }
              }}
              className="w-full px-4 py-2 focus:outline-none text-sm sm:text-base"
            />
            <button
              onClick={() => handleSearch(query)}
              disabled={loading}
              className="bg-[#213F74] text-white px-4 flex items-center justify-center hover:bg-[#002D79] transition"
            >
              {loading ? (
                <svg
                  className="animate-spin h-5 w-5"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              ) : (
                <Search size={20} />
              )}
            </button>
          </div>

          {/* DROPDOWN с результатами */}
          <AnimatePresence>
            {results.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute left-0 right-0 mt-1 bg-white border rounded-lg shadow-lg max-h-80 overflow-y-auto z-[999]"
              >
                {results.map((item) => (
                  <Link
                    key={item.id}
                    to={`/item/${item.id}`}
                    className="flex items-center p-2 border-b hover:bg-gray-100 last:border-b-0"
                    onClick={() => {
                      setResults([])
                      setQuery("")
                    }}
                  >
                    {item.image && (
                      <img
                        src={item.image[0]}
                        alt={item.name}
                        className="w-10 h-10 object-cover rounded mr-3 flex-shrink-0"
                      />
                    )}
                    <div className="flex flex-col overflow-hidden">
                      <span className="font-medium truncate">{item.name}</span>
                      <span className="text-gray-500 text-xs truncate">
                        ({item.manufacturer} - {item.article})
                      </span>
                    </div>
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ---------- ТЕЛЕФОН (desktop only) ---------- */}
        <div className="hidden md:flex flex-col items-end text-[#213F74]">
          <a href="tel:+996703427992" className="text-lg font-semibold leading-none">
            +996 (703) 42 79 92
          </a>
          <a href="tel:+996552060763" className="text-lg font-semibold leading-none">
            +996 (552) 06 07 63
          </a>
        </div>
      </div>
    </div>
  );
};

export default MiddleBar;
