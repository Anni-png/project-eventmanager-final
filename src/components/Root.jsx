import { Outlet } from 'react-router-dom';
import { Navigation } from './Navigation';
import { Box } from '@chakra-ui/react';

export const Root = () => {
    return (

        <Box>
        <Navigation />

        <Box as="main" id="main-content">
            <Outlet />
        </Box>
        </Box>
    );
};