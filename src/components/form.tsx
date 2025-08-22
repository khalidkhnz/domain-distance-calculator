"use client";

import React, { useEffect, useState, useCallback } from "react";
import Input from "./input";
import useDebounce from "@/hooks/use-debounce";
import { dnsLookUp, googleSearch, ipLookup } from "@/actions/actions";
import {
  DnsLookUpResponse,
  GoogleSearchResponse,
  LookupResponse,
} from "@/type/google-response";
import { findApproximateDistance } from "@/lib/utils";

const QueryForm = () => {
  const [query, setQuery] = useState<string>("");
  const [searchResults, setSearchResults] = useState<GoogleSearchResponse>();
  const [dnsResults, setDnsResults] = useState<DnsLookUpResponse[]>([]);
  const [ipResults, setIpResults] = useState<LookupResponse[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const debouncedQuery = useDebounce<string>(query, 800);

  useEffect(() => {
    if (!debouncedQuery) return;

    const search = async () => {
      setIsSearching(true);
      setError("");

      try {
        const result = await googleSearch(debouncedQuery);
        if (result.success && result.response) {
          setSearchResults(result.response);
        } else {
          setError(result.message || "Search failed");
        }
      } catch {
        setError("Search failed");
      } finally {
        setIsSearching(false);
      }
    };

    search();
  }, [debouncedQuery]);

  const handleResultClick = useCallback(
    async (url: string) => {
      setIsLoading(true);
      setError("");

      try {
        if (dnsResults.length >= 2) {
          setDnsResults([]);
          setIpResults([]);
        }

        const dnsResponse = await dnsLookUp(url);
        if (!dnsResponse.success || !dnsResponse.response) {
          setError("DNS lookup failed");
          return;
        }

        const dnsData = dnsResponse.response;
        const ipAddress = dnsData.records.A?.[0]?.address;

        if (!ipAddress) {
          setError("No IP address found");
          return;
        }

        const ipResponse = await ipLookup(ipAddress);
        if (!ipResponse.success || !ipResponse.response) {
          setError("IP lookup failed");
          return;
        }

        setDnsResults((prev) => [...prev, dnsData]);
        setIpResults((prev) => [...prev, ipResponse.response]);
        setError("");
      } catch {
        setError("Lookup failed");
      } finally {
        setIsLoading(false);
      }
    },
    [dnsResults.length]
  );

  const distance =
    ipResults.length >= 2
      ? findApproximateDistance(
          { lat: ipResults[0]?.lat, long: ipResults[0]?.lon },
          { lat: ipResults[1]?.lat, long: ipResults[1]?.lon }
        )
      : null;

  return (
    <div className="max-w-4xl h-auto mx-auto p-4 text-black">
      <h1 className="text-2xl text-white font-bold text-center mb-6">
        Distance Between Domains Calculator
      </h1>

      <div className="bg-gray-200 p-4 rounded-lg mb-6">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          label="Search for websites"
          placeholder="Enter search term..."
        />
      </div>

      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>
      )}

      {isSearching && <div className="text-center py-4">Searching...</div>}

      {isLoading && (
        <div className="text-center py-4 text-white">Loading...</div>
      )}

      {searchResults && !isSearching && !isLoading && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3 text-white">
            Search Results:
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {searchResults.items?.map((item, idx) => (
              <button
                key={`${item.displayLink}-${idx}`}
                onClick={() => handleResultClick(item.displayLink)}
                className="text-left p-3 bg-white border rounded hover:bg-gray-50 cursor-pointer"
              >
                <div className="font-medium">{item.title}</div>
                <div className="text-sm text-gray-600">{item.displayLink}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {dnsResults.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3 text-white">
            Selected Domains:
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dnsResults.map((dns, idx) => {
              const ip = ipResults[idx];
              return (
                <div
                  key={`${dns.hostname}-${idx}`}
                  className="bg-white p-4 border rounded"
                >
                  <h3 className="font-medium mb-2">{dns.hostname}</h3>
                  <div className="text-sm space-y-1">
                    <div>IP: {dns.records.A?.[0]?.address}</div>
                    {ip && (
                      <>
                        <div>
                          Location: {ip.city}, {ip.country}
                        </div>
                        <div>
                          Coordinates: {ip.lat}, {ip.lon}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {distance && (
        <div className="bg-blue-100 p-4 rounded text-center">
          <h2 className="text-lg font-semibold mb-2">Distance</h2>
          <div className="text-2xl font-bold">{distance.toFixed(2)} KM</div>
        </div>
      )}
    </div>
  );
};

export default QueryForm;
