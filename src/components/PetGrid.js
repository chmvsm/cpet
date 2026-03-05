import React, { useState, useEffect } from 'react';
import PetCard from './PetCard';
import { Search, Filter, Dog, Cat, Bird, Rabbit } from 'lucide-react';

const DUMMY_PETS = [
    { id: 1, name: 'Luna', type: 'Dog', breed: 'Golden Retriever', age: '2 years', image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80', tags: ['Playful', 'Healthy'] },
    { id: 2, name: 'Milo', type: 'Cat', breed: 'Scottish Fold', age: '1 year', image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80', tags: ['Quiet', 'Friendly'] },
    { id: 3, name: 'Oliver', type: 'Bird', breed: 'Parrot', age: '6 months', image: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=800&q=80', tags: ['Vocal', 'Smart'] },
    { id: 4, name: 'Bella', type: 'Dog', breed: 'Beagle', age: '3 years', image: 'https://images.unsplash.com/photo-1505628346881-b72b27e84530?auto=format&fit=crop&w=800&q=80', tags: ['Energetic', 'Loyal'] },
    { id: 5, name: 'Coco', type: 'Rabbit', breed: 'Dutch', age: '4 months', image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=800&q=80', tags: ['Shy', 'Cute'] },
    { id: 6, name: 'Leo', type: 'Cat', breed: 'Maine Coon', age: '4 years', image: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=800&q=80', tags: ['Large', 'Gentle'] },
];

const PetGrid = () => {
    const [filter, setFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredPets, setFilteredPets] = useState(DUMMY_PETS);

    useEffect(() => {
        let result = DUMMY_PETS;
        if (filter !== 'All') {
            result = result.filter(pet => pet.type === filter);
        }
        if (searchTerm) {
            result = result.filter(pet =>
                pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                pet.breed.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        setFilteredPets(result);
    }, [filter, searchTerm]);

    const categories = [
        { name: 'All', icon: <Filter size={18} /> },
        { name: 'Dog', icon: <Dog size={18} /> },
        { name: 'Cat', icon: <Cat size={18} /> },
        { name: 'Bird', icon: <Bird size={18} /> },
        { name: 'Rabbit', icon: <Rabbit size={18} /> },
    ];

    return (
        <section id="adopt" style={{ padding: '60px 0' }}>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                marginBottom: '60px'
            }}>
                <h2 style={{ fontSize: '42px', marginBottom: '16px', textAlign: 'center' }}>
                    Meet Your <span style={{ color: 'var(--primary)' }}>New Best Friend</span>
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.6)', maxWidth: '600px', textAlign: 'center', marginBottom: '40px' }}>
                    Browse through our curated list of pets waiting for a home. Use the filters to find the perfect match for your lifestyle.
                </p>

                {/* Search and Filters */}
                <div style={{
                    display: 'flex',
                    gap: '20px',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '100%'
                }}>
                    <div style={{
                        position: 'relative',
                        width: 'clamp(300px, 40vw, 500px)'
                    }}>
                        <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', opacity: 0.5 }} />
                        <input
                            type="text"
                            placeholder="Search by name or breed..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                width: '100%',
                                background: 'rgba(255,255,255,0.05)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                padding: '14px 20px 14px 50px',
                                borderRadius: '50px',
                                color: 'white',
                                fontSize: '16px',
                                outline: 'none',
                                transition: 'all 0.3s'
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                            onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '10px' }}>
                        {categories.map(cat => (
                            <button
                                key={cat.name}
                                onClick={() => setFilter(cat.name)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    padding: '10px 20px',
                                    borderRadius: '50px',
                                    border: filter === cat.name ? 'none' : '1px solid rgba(255,255,255,0.1)',
                                    background: filter === cat.name ? 'var(--primary)' : 'rgba(255,255,255,0.05)',
                                    color: filter === cat.name ? 'white' : 'rgba(255,255,255,0.7)',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s',
                                    fontWeight: 600
                                }}
                            >
                                {cat.icon} {cat.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '32px',
                width: '100%'
            }}>
                {filteredPets.length > 0 ? (
                    filteredPets.map(pet => (
                        <PetCard key={pet.id} pet={pet} />
                    ))
                ) : (
                    <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '100px 0', opacity: 0.5 }}>
                        <p style={{ fontSize: '20px' }}>No pets found matching your criteria.</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default PetGrid;
