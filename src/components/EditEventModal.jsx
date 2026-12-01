import { 
    Dialog,
    Button,
    Input,
    Textarea,
    Portal,
    Checkbox,
    Field,
    Fieldset,
} from '@chakra-ui/react';
import { useState, useEffect } from 'react'
import { updateEvent } from '../services/api';
import { toaster } from './ui/toaster';
import { useEvents } from '../hooks/useEvents';

const toLocalDateTime = (value) => {
    if (!value) return '';

    const date = new Date(value);

    if(Number.isNaN(date.getTime())) return '';

    date.setMinutes(
        date.getMinutes() - date.getTimezoneOffset()
    );

    return date.toISOString().slice(0, 16);
};

export const EditEventModal = ({ isOpen, onClose, event }) => {

    const { setEvents, categories } = useEvents();

    const [title, setTitle] = useState(event?.title || '');
    const [description, setDescription] = useState(event?.description || '');
    const [image, setImage] = useState(event?.image || '');
    const [location, setLocation] = useState(event?.location || '');
    const [startTime, setStartTime] = useState(event?.startTime || '');
    const [endTime, setEndTime] = useState(event?.endTime || '');

    const [selectedCategories, setSelectedCategories] = useState(event?.categoryIds || []);

    // load event data when modal opens
    useEffect(() => {
        if (event) {
            setTitle(event.title || '');
            setDescription(event.description || '');
            setImage(event.image || '');
            setLocation(event.location || '');
            setStartTime(toLocalDateTime(event.startTime));
            setEndTime(toLocalDateTime(event.endTime));
            setSelectedCategories(event.categoryIds || []);
        }
    }, [event, isOpen]);

    if (!event) {
        return null;
    }
    
    const handleUpdates = async (e) => {
        e.preventDefault();

        if(selectedCategories.length === 0) {
            toaster.create({
                title: 'Please select a category',
                description: 'Select at least one category',
                type: 'error',
            });
            return;
        }

        if (new Date(endTime) <= new Date(startTime)) {
            toaster.create({
                title: 'Invalid event time',
                description: 'End time must be after start time',
                type: "error",
            });
            return;
        }

        const updatedEvent = {
            title,
            description,
            image,
            location,
            startTime,
            endTime,
            categoryIds: selectedCategories,
        };

        try {
            const savedEvent = await updateEvent(event.id, updatedEvent);

            setEvents((prevEvents) => 
                prevEvents.map((item) =>
                    item.id === event.id ? savedEvent : item
                ));

            toaster.create({
                title: 'Event updated!',
                description: 'Your changes were successfully saved.',
                type: "success",
            });

            onClose();

        } catch (error) {
            toaster.create({
                title: 'Event update failed!',
                description: error.message,
                type: 'error',
            });
        }
    };

    const handleCategoryChanges = (categoryId) => {
        setSelectedCategories((prev) =>
        prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
    };

    return (
        <Dialog.Root
        open={isOpen}
        onOpenChange={(details) => {
            if(!details.open) {
                onClose();
            }
        }}
        >
            <Portal>
                <Dialog.Backdrop />

                <Dialog.Positioner>
                    <Dialog.Content>
                        <Dialog.Header>
                            <Dialog.Title>
                                Edit Event
                            </Dialog.Title>
                        </Dialog.Header>
                    
                <Dialog.Body>
                    <form id="edit-event-form" onSubmit={handleUpdates}>

                        <Field.Root required>
                        <Field.Label>Event title</Field.Label>
                        <Input 
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Event title"
                            required
                        />
                        </Field.Root>

                        <Field.Root required>
                            <Field.Label>Description</Field.Label>
                        <Textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Description"
                            required
                            />
                        </Field.Root>

                        <Field.Root required>
                            <Field.Label>Image URL</Field.Label>
                        <Input 
                            value={image}
                            onChange={(e) => setImage(e.target.value)}
                            placeholder="Image URL"
                            required
                        />
                        </Field.Root>

                        <Field.Root required>
                            <Field.Label>Location</Field.Label>
                        <Input 
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            placeholder="Location"
                            required
                        />
                        </Field.Root>

                        <Field.Root required>
                        <Field.Label>Start time</Field.Label>
                        <Input 
                            type="datetime-local"
                            value={startTime}
                            onChange={(e) => setStartTime(e.target.value)}
                            required
                        />
                        </Field.Root>

                        <Field.Root required>
                        <Field.Label>End time</Field.Label>
                        <Input 
                            type="datetime-local"
                            value={endTime}
                            onChange={(e) => setEndTime(e.target.value)}
                            required
                        />
                        </Field.Root>

                            <Fieldset.Root>

                            <Fieldset.Legend>Categories</Fieldset.Legend>
                                <Fieldset.HelperText>
                                    Select at least one category.
                                </Fieldset.HelperText>
                            <Fieldset.Content>
                                {categories.map((category) => (
                                    <Checkbox.Root
                                        key={category.id}
                                        checked={selectedCategories.includes(category.id)}
                                        onCheckedChange={() => 
                                            handleCategoryChanges(category.id)
                                        }>
                                            <Checkbox.HiddenInput />
                                            <Checkbox.Control />
                                            <Checkbox.Label>
                                                {category.name}
                                            </Checkbox.Label>
                                    </Checkbox.Root>
                                ))}                              
                            </Fieldset.Content>
                    </ Fieldset.Root>
                </form>

                </Dialog.Body>

                <Dialog.Footer>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClose}>
                        Cancel
                    </Button>

                    <Button 
                        type="submit"
                        form="edit-event-form"
                        colorPalette="blue">
                        Save Changes
                    </Button>
                </Dialog.Footer>
            </Dialog.Content>
            </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    );
};