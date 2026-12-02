const API_URL = import.meta.env.VITE_API_URL;

// load all events
export const getEvents = async () => {
    const response = await fetch(`${API_URL}/events`);

    if (!response.ok) {
        throw new Error("Events could not be loaded.");
    } return response.json();
};

// load all categories
export const getCategories = async () => {
    const response = await fetch(`${API_URL}/categories`);

    if (!response.ok) {
        throw new Error("Categories could not be loaded.");
    } return response.json();
};

// create new events
export const createEvent = async (event) => {
    const response = await fetch((`${API_URL}/events`), {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(event),
    });

    if (!response.ok) {
        throw new Error("Event could not be created.");
    } return response.json();
};

// edit event 
export const updateEvent = async (id, event) => {
    const response = await fetch(`${API_URL}/events/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(event),
    });

    if (!response.ok) {
        throw new Error("Event could not be updated.");
    } return response.json();
};

// deleting event

export const deleteEvent = async (id) => {
    const response = await fetch(`${API_URL}/events/${id}`, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw new Error("Event could not be deleted.");
    }
};