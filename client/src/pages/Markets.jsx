import React from 'react'
import Card from '../components/Card'
import { getEvents } from '../api/api'
import { useEffect } from 'react'

const Markets = () => {
    const [events, setEvents] = React.useState([]);
    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const getevent = await getEvents();
                setEvents(getevent.data || []);
                console.log('Fetched Events:', getevent.data);
            } catch (error) {
                console.error('Error fetching events:', error);
            }
        }
    fetchEvents()}, [])

  return (
    <div style={{ padding: '20px' }}>
        <h1>Markets Page</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '16px' }}>
            {events.length > 0 ? (
                events.map((event) => ( 
                    <Card key={event._id} event={event}/>
                ))
            ) : (
                <p>No events available</p>
            )}
        </div>
    </div>
  )
}

export default Markets