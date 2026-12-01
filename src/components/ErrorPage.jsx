import {
    Box,
    Heading,
    Text,
    Button,
 } from '@chakra-ui/react';

 import { 
    useRouteError,
    useNavigate,
 } from 'react-router-dom';

 export const ErrorPage = () => {
    const error = useRouteError();
    const navigate = useNavigate();

    return (
        <Box p={8}>
            <Heading as="h1" mb={4}>Something went wrong</Heading>

            <Text role="alert" mb={4}>
                {error?.statusText ||
                    error?.message ||
                    'An unexpected error occurred.'}
            </Text>

            <Button onClick={() => navigate('/')}>Back to events</Button>
        </Box>
    );
 };