/**
 * event.model.js
 */

import Event from '../data/createEventTable.js';

/** Creates and saves a new event to the database */
export const createEventService = async (
    eventName, eventType, eventStartDate, eventEndDate, eventLocation, eventDescription
) => {
    const newEvent = new Event({
        event_name: eventName,
        event_type: eventType,
        event_startDate: eventStartDate,
        event_endDate: eventEndDate,
        event_location: eventLocation,
        event_description: eventDescription
    });
    return await newEvent.save();
}

/** Retrieves all events from the database */
export const getAllEventService = async () => {
    return await Event.find();
}

/** Events for the public website: only the fields it needs, soonest first */
export const getPublicEventService = async () => {
    return await Event.find()
        .select('event_name event_type event_startDate event_endDate event_location event_description')
        .sort({ event_startDate: 1 });
}

/** Retrieves an event by ID */
export const getEventByIdService = async (id) => {
    return await Event.findById(id);
}

/** Updates an event by ID and returns the updated document */
export const updateEventService = async (
    id, eventName, eventType, eventStartDate, eventEndDate, eventLocation, eventDescription
) => {
    return await Event.findByIdAndUpdate(
        id,
        {
            event_name: eventName,
            event_type: eventType,
            event_startDate: eventStartDate,
            event_endDate: eventEndDate,
            event_location: eventLocation,
            event_description: eventDescription
        },
        { new: true }
    );
}

/** Deletes an event by ID and returns the deleted document */
export const deleteEventService = async (id) => {
    return await Event.findByIdAndDelete(id);
}