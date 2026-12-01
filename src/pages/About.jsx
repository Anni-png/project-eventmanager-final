import { Box, Heading, Text, Stack } from '@chakra-ui/react';

export const AboutPage = () => {
    return (
        <Box p={5} maxW="900px" mx="auto">
            <Stack gap={4}>
                <Heading as="h1">
                    About us
                </Heading>

                <Text fontSize="lg">Welcome to our Event Management App!</Text>

                <Text>
                    Our application helps you discover,
                    organize and manage different events.
                    You can create new events, edit existing
                    events and explore upcoming activities.</Text>

                <Text>
                    Thank you for visiting our application!
                </Text>
            </Stack>
        </Box>
    );
};