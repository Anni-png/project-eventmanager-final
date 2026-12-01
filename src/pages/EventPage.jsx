import { 
        Heading,
        Text,
        Image,
        Box,
        Badge,
        Stack,
        Button,
        Skeleton,
        Dialog,
        Portal,
        VisuallyHidden,
 } from '@chakra-ui/react';

 import { useState, useRef } from 'react';
 import { useParams, useNavigate } from 'react-router-dom';
 import { EditEventModal } from '../components/EditEventModal';
 import { deleteEvent } from '../services/api';
 import { toaster } from '../components/ui/toaster';
 import { useEvents } from '../hooks/useEvents';
 import { formatDateTime } from '../utils/formatDateTime';

export const EventPage = () => {

    const { eventId } = useParams();
    const navigate = useNavigate();
    const cancelRef = useRef(null);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);

    const { events, categories, loading, error, setEvents } = useEvents();

    // loading skeleton
    if (loading) {

        return (
            <Box p={5} maxW="900px" mx="auto">

                <VisuallyHidden role="status">Loading events, please wait.</VisuallyHidden>
                
                <Stack gap={4}>
                    <Skeleton height="40px" width="60%" />
                    <Skeleton height="350px" />
                    <Skeleton height="20px"  />
                    <Skeleton height="20px" width="80%" />
                    <Skeleton height="20px" width="40%" />
                </Stack>
            </Box>
            );
            }

        // error handling
        if(error) {
            return <Text role="alert" color="red.500">Error: {error}</Text>
        }

        // find the event 
        const event = events.find(
            (event) => String(event.id) === eventId
        );

        // event not found
        if(!event) {
        return (
            <Box p={5}>
                <Heading as="h1" mb={6}>Event not found</Heading>
                <Button mt={4} onClick={() => navigate('/')}>Back to events</Button>
            </Box>
        );
        }

        // find matching categories
        const eventCategories = categories.filter(
            (category) =>
                event.categoryIds?.includes(category.id)
        );

        // delete
        const handleDelete = async () => {
            try {
                await deleteEvent(event.id);

                setEvents((prevEvents) => 
                    prevEvents.filter((item) => item.id !== event.id)
                );

                toaster.create({
                    title: 'successfully deleted!',
                    description: 'The event is successfully deleted',
                    type: "success",
                });

                navigate('/');
                
            } catch (error) {
                toaster.create({
                    title: 'Event not deleted',
                    description: error.message,
                    type: 'error',
                });
            }
        };

        return (
            <Box p={5} maxWidth="900px" mx="auto">
                <Button
                mb={5}
                variant="outline"
                onClick={() => navigate('/')}
                >Back to events
                </Button>

                <Button
                mb={5}
                colorPalette="blue"
                onClick={() => setIsEditOpen(true)}
                >
                Edit Event
                </Button>

                <Button
                mb={5}
                colorPalette="red"
                onClick={() => setIsDeleteOpen(true)}
                >
                Delete Event
                </Button>

            <Stack gap={4}>

                <Heading as="h1" size="2xl">
                    {event.title}
                </Heading>

                <Image 
                src={event.image}
                alt={event.title}
                width="100%"
                maxH="400px"
                objectFit="cover"
                />

                <Text fontSize="lg">{event.description}</Text>

                <Text>
                    <strong>Location: </strong> {event.location}
                </Text>

                <Text>
                    <strong>Start: </strong> {formatDateTime(event.startTime)}
                </Text>

                <Text>
                    <strong>End: </strong> {formatDateTime(event.endTime)}
                </Text>

                <Box>
                    <Text fontWeight="bold">
                        Categories: 
                    </Text>

                    {eventCategories.map((category) => (
                        <Badge key={category.id} mr={2}>
                            {category.name}
                        </Badge>
                    ))}

                </Box>
            </Stack>

            <EditEventModal 
            isOpen={isEditOpen}
            onClose={()=> setIsEditOpen(false)}
            event={event} />

            <Dialog.Root
                initialFocusEl={() => cancelRef.current}
                role="alertdialog"
                open={isDeleteOpen}
                onOpenChange={(details) => {
                    if (!details.open) {
                        setIsDeleteOpen(false);
                    }
                }}>
                    <Portal>
                        <Dialog.Backdrop />
                            <Dialog.Positioner>

                                <Dialog.Content>
                                    <Dialog.Header>
                                        <Dialog.Title>
                                            Delete Event?
                                        </Dialog.Title>
                                    </Dialog.Header>

                                    <Dialog.Body>
                                        <Dialog.Description>
                                        Are you sure you want to delete
                                        &quot;{event.title}&quot;?
                                        This action cannot be undone.
                                        </Dialog.Description>
                                    </Dialog.Body>

                                    <Dialog.Footer>
                                        <Button
                                            ref={cancelRef}
                                            variant="outline"
                                            onClick={() => setIsDeleteOpen(false)}>
                                            Cancel
                                        </Button>

                                        <Button
                                            colorPalette="red"
                                            onClick={handleDelete}>
                                            Yes, delete
                                        </Button>
                                    </Dialog.Footer>

                                </Dialog.Content>

                            </Dialog.Positioner>
                    </Portal>
            </Dialog.Root>
        </Box>
    );
};