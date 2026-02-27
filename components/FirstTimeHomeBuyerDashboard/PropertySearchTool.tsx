import React, { useState } from 'react';
import { Search, MapPin, Bed, Bath, Home, ArrowRight, Heart } from 'lucide-react';

interface Props {
    onCalculate: (result: string) => void;
    onComplete?: () => void;
}

interface Listing {
    id: number;
    address: string;
    price: number;
    beds: number;
    baths: number;
    sqft: number;
    image: string;
    status: 'Active' | 'Pending' | 'New';
}

const PropertySearchTool: React.FC<Props> = ({ onCalculate, onComplete }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [priceRange, setPriceRange] = useState(550000);
    const [isSearching, setIsSearching] = useState(false);
    const [results, setResults] = useState<Listing[]>([]);

    const mockListings: Listing[] = [
        { id: 1, address: '123 Maple Avenue', price: 450000, beds: 3, baths: 2, sqft: 1850, status: 'New', image: 'bg-emerald-900' },
        { id: 2, address: '4509 Oak Ridge Dr', price: 525000, beds: 4, baths: 3, sqft: 2400, status: 'Active', image: 'bg-blue-900' },
        { id: 3, address: '78 Sunset Boulevard', price: 395000, beds: 2, baths: 2, sqft: 1200, status: 'Active', image: 'bg-indigo-900' },
        { id: 4, address: '992 River Walk Ln', price: 610000, beds: 4, baths: 3.5, sqft: 3100, status: 'Pending', image: 'bg-slate-700' },
    ];

    const handleSearch = () => {
        setIsSearching(true);
        setResults([]);
        setTimeout(() => {
            const filtered = mockListings.filter(l => l.price <= priceRange);
            setResults(filtered);
            setIsSearching(false);
            onCalculate(`Property Search: Found ${filtered.length} listings under $${priceRange.toLocaleString()} in target area.`);
            onComplete?.();
        }, 1500);
    };

    return (
        <div className="space-y-8">
            <div>
                <h3 className="text-lg font-bold text-white mb-2">MLS Access Portal</h3>
                <div className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex flex-col md:flex-row gap-4 mb-8">
                    <div className="flex-grow relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input type="text" placeholder="City, Zip, or Neighborhood" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:border-blue-500 outline-none" />
                    </div>
                    <div className="md:w-1/3 space-y-1">
                        <div className="flex justify-between text-xs text-slate-400"><span>Max Price</span><span className="text-emerald-400 font-mono">${priceRange.toLocaleString()}</span></div>
                        <input type="range" min="200000" max="1000000" step="10000" value={priceRange} onChange={(e) => setPriceRange(Number(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-500" />
                    </div>
                    <button onClick={handleSearch} disabled={isSearching} className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-all min-w-[120px]">
                        {isSearching ? '...' : 'Search'}
                    </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {results.map(listing => (
                        <div key={listing.id} className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 group hover:border-slate-500 transition-all">
                            <div className={`h-40 w-full ${listing.image} relative p-3 flex flex-col justify-between text-white font-black`}>
                                <div className="flex justify-between items-start">
                                    <span className={`px-2 py-1 rounded text-[10px] uppercase ${listing.status === 'Active' ? 'bg-emerald-500' : 'bg-blue-500'}`}>{listing.status}</span>
                                    <Heart className="w-4 h-4 opacity-50" />
                                </div>
                                <div className="text-2xl">${listing.price.toLocaleString()}</div>
                            </div>
                            <div className="p-4">
                                <h4 className="font-bold text-white mb-1">{listing.address}</h4>
                                <div className="flex items-center gap-4 text-xs text-slate-400 mb-4">
                                    <div className="flex items-center gap-1"><Bed className="w-3 h-3" /> {listing.beds}</div>
                                    <div className="flex items-center gap-1"><Bath className="w-3 h-3" /> {listing.baths}</div>
                                    <div className="flex items-center gap-1"><Home className="w-3 h-3" /> {listing.sqft}</div>
                                </div>
                                <button className="w-full py-2 bg-slate-700 text-white text-xs font-bold rounded-lg group-hover:bg-blue-600 transition-colors">Schedule Viewing</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PropertySearchTool;
