import {
    Heading,
    Text,
    Image,
    Box,
    SimpleGrid,
    Card,
    Badge,
    Stack,
    Input,
    Checkbox,
    Skeleton,
    Fieldset,
    VisuallyHidden,
} from '@chakra-ui/react';

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useEvents } from '../hooks/useEvents';
import { formatDateTime } from '../utils/formatDateTime';

export const EventsPage = () => {

    const { events, categories, loading, error } =
        useEvents();

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategories, setSelectedCategories] = useState([]);

    const handleCategoryChange = (categoryId) => {
        setSelectedCategories((prev) => 
            prev.includes(categoryId)
                ? prev.filter((id) => id !== categoryId)
                : [...prev, categoryId]
        );
    };

    if (loading) {
        return (
        <Box p={5}>

            <VisuallyHidden role="status">Loading events, please wait.</VisuallyHidden>

            <Skeleton height="40px" mb={6} width="200px" />
            <Skeleton height="40px" mb={5} />

            <SimpleGrid
                columns={{ base: 1, md: 2, lg: 3 }}
                gap={6}
            >
                {[1, 2, 3, 4, 5, 6].map((item) => (
                    <Card.Root key={item} overflow="hidden">
                        <Skeleton height="200px" />
                        <Card.Body>
                            <Stack gap={3}>
                                <Skeleton height="25px" />
                                <Skeleton height="20px" />
                                <Skeleton height="20px" />
                                <Skeleton height="20px" width="60%" />
                            </Stack>
                        </Card.Body>
                    </Card.Root>
                ))}

            </SimpleGrid>
        </Box>
        )
    }

    if (error) {
        return <Text role="alert" color="red.500">Error: {error}</Text>;
    }

    const filteredEvents = events.filter((event) => {

        const matchesSearch = event.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesCategory =
            selectedCategories.length === 0 ||
            selectedCategories.some((categoryId) =>
                event.categoryIds?.includes(categoryId)
            );

            return matchesSearch && matchesCategory;
    });

    return (
        <Box p={5}>
            <Heading as="h1" mb={6}>List of Events</Heading>
            <Input
                mb={5}
                placeholder="Search events..."
                aria-label="Search events"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)} />

        <Fieldset.Root>
                <Fieldset.Legend>
                    Filter by category
                </Fieldset.Legend>

            <Fieldset.Content>
                {categories.map((category) => (
                    <Checkbox.Root
                        key={category.id}
                        checked={selectedCategories.includes(category.id)}
                        onCheckedChange={() =>
                            handleCategoryChange(category.id)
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
                <Text role="status" mb={3}>{filteredEvents.length} events found</Text>
            <SimpleGrid
                columns={{ base: 1, md: 2, lg: 3 }}
                gap={6}
            >

                {filteredEvents.length === 0 ? (
                <Text>No events match your search.</Text>
                ) : (
                filteredEvents.map((event) => {

                    const eventCategories = categories.filter(
                        (category) =>
                            event.categoryIds?.includes(category.id)
                    );

                    return (
                        <Card.Root 
                            asChild 
                            overflow="hidden"
                            key={event.id} 
                            cursor="pointer"
                            _focusVisible={{
                                outline: '3px solid',
                                outlineColor: 'blue.500',
                                outlineOffset: '3px',
                            }}
                            >
                            <Link to={`/event/${event.id}`}
                            aria-label={`View details for ${event.title}`}>

                            <Image
                                src={event.image}
                                alt={event.title}
                                height="200px"
                                width="100%"
                                objectFit="cover"
                            />

                            <Card.Body>
                                <Stack gap={3}>

                                    <Heading as="h2" size="md">
                                        {event.title}
                                    </Heading>

                                    <Text>
                                        {event.description}
                                    </Text>

                                    <Text fontSize="sm">
                                        Start: {formatDateTime(event.startTime)}
                                    </Text>

                                    <Text fontSize="sm">
                                        End: {formatDateTime(event.endTime)}
                                    </Text>

                                    <Box>
                                        {eventCategories.map((category) => (
                                            <Badge
                                                key={category.id}
                                                mr={2}
                                            >
                                                {category.name}
                                            </Badge>
                                        ))}
                                    </Box>

                                </Stack>
                            </Card.Body>
                            </Link>
                        </Card.Root>
                    );
                })
            )}
            </SimpleGrid>
        </Box>
    );
};
