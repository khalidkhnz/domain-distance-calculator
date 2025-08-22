"use server"

import { DnsLookUpResponse, GoogleSearchResponse, LookupResponse } from "@/type/google-response";

interface GoogleSearchActionResponse {
    success: boolean;
    message: string;
    response: GoogleSearchResponse | null;
}

export async function googleSearch(searchTerm=""):Promise<GoogleSearchActionResponse> {
    const endpoint = `https://www.googleapis.com/customsearch/v1?key=AIzaSyCbfyoXSqKDF9tirkINKHRFOjvXL1adA3k&cx=c510f34fc9abc47d3&q=${encodeURIComponent(searchTerm)}`
    try {
        const response:GoogleSearchResponse = await fetch(endpoint).then((r)=>r.json());
        return {success:true, response, message:"Data Fetched successfully"}        
    } catch (error) {
        return {success:false, response:null, message: (error as any)?.message || "Something went wrong"}        
    }
}


export async function dnsLookUp(url=""){
    const endpoint = `https://networkcalc.com/api/dns/lookup/${encodeURIComponent(url)}`
    try {
        const response:DnsLookUpResponse = await fetch(endpoint).then((r)=>r.json());
        return {success:true, response, message:"Data Fetched successfully"}        
    } catch (error) {
        return {success:false, response:null, message: (error as any)?.message || "Something went wrong"}        
    }
}

export async function ipLookup(ip=""){
    const endpoint = `http://ip-api.com/json/${ip}`
    try {
        const response:LookupResponse = await fetch(endpoint).then((r)=>r.json());
        return {success:true, response, message:"Data Fetched successfully"}        
    } catch (error) {
        return {success:false, response:null, message: (error as any)?.message || "Something went wrong"}        
    }
}