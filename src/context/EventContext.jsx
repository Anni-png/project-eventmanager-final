import { createContext, useState, useEffect } from "react";
import { getEvents, getCategories } from "../services/api";

// create context
export const EventContext = createContext();

// create provider
export const EventProvider = ({ children }) => {

    const [events, setEvents] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // load events and categories
    useEffect(() => {

        const fetchData = async () => {
            try {
                const eventsData = await getEvents();
                const categoriesData = await getCategories();

                setEvents(eventsData);
                setCategories(categoriesData);
                
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <EventContext.Provider
            value={{
                events,
                setEvents,
                categories,
                setCategories,
                loading,
                error
            }}>
                {children}
        </EventContext.Provider>
    );
};