import { useEffect, useState } from 'react';
import { getPortfolio } from '../api/api';
import { useNavigate } from 'react-router-dom';


const Portfolio = () => {
    const [usd, setUsd] = useState(0);
    const [positions, setPositions] = useState({});
    const [loading, setLoading] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
      const navigate = useNavigate();

    
      const goOrder = ()=>{
        navigate('/orders');
      }
    


    useEffect(() => {
        const fetchUserData = async (balance) => {
            try {
                const res = await getPortfolio();
                setUsd(res.data.usdBalance);
                setPositions(res.data.portfolio);
                setName(res.data.name);
                setEmail(res.data.email);
            } catch (error) {
                console.error("Failed to load portfolio", error);
            } finally {
                setLoading(false);
            }
        };
        fetchUserData();
    }, []);

    if (loading) return <h3>Loading Portfolio...</h3>;

    return (
        <div style={{ padding: '2rem' }}>
            <h2>My Portfolio 💰</h2>

             <div style={{ background: '#f4f4f4', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
                {/* Convert cents back to dollars for display */}
                <h3>name: {name}</h3>
                <h3>email: {email}</h3>
            </div>
            
            <div style={{ background: '#f4f4f4', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
                {/* Convert cents back to dollars for display */}
                <h3>Available Balance: ${usd}</h3>
            </div>

            <h3>Active Positions</h3>
            {Object.keys(positions).length === 0 ? (
                <p>You have no active tickets.</p>
            ) : (
                <ul>
                    {Object.entries(positions).map(([asset, qty]) => (
                        <li key={asset} style={{ fontSize: '1.2rem', margin: '10px 0' }}>
                            <strong>{asset.replace('balance.', '')}</strong> ➡️ {qty} shares
                        </li>
                    ))}
                </ul>
            )}

            <button className='outline ' onClick={goOrder}>my_Orders</button>
        </div>
    );
};

export default Portfolio;