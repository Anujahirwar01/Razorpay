import React from 'react'
import { Box,Stack,Heading } from '@chakra-ui/react'
import Card from './Card.jsx'
import axios from 'axios'

const Home = () => {
    const checkoutHandler = async(amount) => {
        const {data:{key}} = await axios.get("http://localhost:3000/api/getkey")
        const {data:{order}} = await axios.post("http://localhost:3000/api/checkout",{amount})
        // console.log(data);
        const options = {
    key, // Enter the Key ID generated from the Dashboard
    amount: order.amount, // Amount is in currency subunits. 
    currency: "INR",
    name: "Levi Store",
    description: "buy some thing cool",
    image: "https://example.com/your_logo",
    order_id: order.id, //This is a sample Order ID. Pass the `id` obtained in the response of Step 1
    callback_url: "https://localhost:3000/api/paymentverification",
    prefill: {
        name: "Gaurav Kumar",
        email: "gaurav.kumar@example.com",
        contact: "+919876543210"
    },
    notes: {
        address: "Razorpay Corporate Office"
    },
    theme: {
        color: "#3399cc"
    }
};
const  razor = new Razorpay(options);
razor.open();
    }
  return (
    <Box>
        <Stack direction={"row"}>
            <Card amount={5000} img={"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGFwdG9wfGVufDB8fDB8fHww"} checkoutHandler={checkoutHandler}/>
            <Card amount={3000} img={"https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8a2V5Ym9hcmR8ZW58MHx8MHx8fDA%3D"} checkoutHandler={checkoutHandler}/>
            <Card amount={10000} img={"https://images.unsplash.com/photo-1621164071312-67bb68821b3f?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z3JhcGhpYyUyMGNhcmR8ZW58MHx8MHx8fDA%3D"} checkoutHandler={checkoutHandler}/>
        </Stack>
    </Box>
  )
}

export default Home
