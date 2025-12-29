import { VStack } from '@chakra-ui/react'
import { Box, Heading } from '@chakra-ui/react'
import { Text } from '@chakra-ui/react'
import { useSearchParams } from 'react-router'
import React from 'react'

const PaymentSuccess = () => {
    const searchQuery = useSearchParams()[0];
    const reference = searchQuery.get('reference');
    return (
        <Box>
            <VStack justifyContent={"center"} alignItems={"center"} height={"100vh"} spacing={6}>
                <Heading textTransform={"uppercase"}>Order Successfull</Heading>
                <Text>
                    Reference No: {reference || 'N/A'}
                </Text>
            </VStack>
        </Box>
    )
}

export default PaymentSuccess
