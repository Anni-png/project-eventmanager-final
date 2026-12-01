import { useState } from 'react';
import { Flex, Link, Button } from '@chakra-ui/react';
import { NavLink as RouterLink } from 'react-router-dom';
import { AddEventModal } from './AddEventModal';

export const Navigation = () => {

    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav aria-label="Main navigation">
            <Flex gap={4} p={4} align="center">
                <Link asChild>
                    <RouterLink to="/">
                        Events
                    </RouterLink>
                </Link>
                
                  <Link asChild>
                    <RouterLink to="/about">
                       About Us
                    </RouterLink>  
                </Link>

                <Button onClick={() => setIsOpen(true)}>
                    Add Event
                </Button>

                <AddEventModal 
                    isOpen={isOpen}
                    onClose={() => setIsOpen(false)}/>
            </Flex>
        </nav>
    );
};