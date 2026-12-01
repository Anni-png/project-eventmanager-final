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
 import { useState } from 'react';
 import { createEvent } from '../services/api';
 import { toaster } from './ui/toaster';
 import { useEvents } from '../hooks/useEvents';


 export const AddEventModal = ({isOpen, onClose}) => {

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState('');
    const [location, setLocation] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');

    const [selectedCategories, setSelectedCategories] = useState([]);

    const handleCategoryChanges = (categoryId) => {
        setSelectedCategories((prev) =>
        prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
        );
    };

    const { setEvents, categories } = useEvents();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (selectedCategories.length === 0) {
            toaster.create({
                title: 'Please enter a category',
                description: 'Select at least one category',
                type: "error",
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

        const newEvent = {
            title,
            description,
            image,
            location,
            startTime,
            endTime,
            categoryIds: selectedCategories,
        };

        try {
            const createdEvent = await createEvent(newEvent);

            setEvents((prevEvents) => [
                ...prevEvents,
                createdEvent,
            ]);

            toaster.create({
                title: 'Event created!',
                description: 'Event was successfully saved.',
                type: 'success',
            });

            setTitle('');
            setImage('');
            setLocation('');
            setDescription('');
            setStartTime('');
            setEndTime('');
            setSelectedCategories([]);

            onClose();

        } catch (error) {
            toaster.create({
                title: 'Error creating event',
                description: error.message,
                type: 'error',
            });
        }
    };

    return (
        <Dialog.Root 
            open={isOpen}
            onOpenChange={(details) => {
                if (!details.open)
                    onClose();
            }}
        >
        <Portal>
            <Dialog.Backdrop />

            <Dialog.Positioner>
            <Dialog.Content>

                <Dialog.Header>
                    <Dialog.Title>
                        Add a new event
                    </Dialog.Title>
                </Dialog.Header>

                <form onSubmit={handleSubmit}>
                <Dialog.Body>
                    
                    <Field.Root required>
                        <Field.Label>Event title</Field.Label>
                        <Input 
                        placeholder="Event Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        />
                        </Field.Root>

                    <Field.Root required>
                        <Field.Label>Description</Field.Label>
                        <Textarea 
                        placeholder="Event description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                        />
                        </Field.Root>

                     <Field.Root required>     
                        <Field.Label>Image URL</Field.Label>              
                        <Input 
                        placeholder="Image URL"
                        value={image}
                        onChange={(e) => setImage(e.target.value)}
                        required
                        />
                        </Field.Root>

                    <Field.Root required>
                        <Field.Label>Location</Field.Label>
                        <Input 
                        placeholder="Location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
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
                                <Checkbox.Label>{category.name}</Checkbox.Label>
                                </Checkbox.Root>
                            ))}
                        </Fieldset.Content>
                        </Fieldset.Root>

                </Dialog.Body>

                <Dialog.Footer>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClose}>
                            Cancel
                    </Button>

                    <Button
                        colorPalette="blue"
                        type="submit"
                    >Create Event
                    </Button>
                </Dialog.Footer>
                   </form> 
            </Dialog.Content>
            
        </Dialog.Positioner>

        </Portal>
        </Dialog.Root>
    );
 };