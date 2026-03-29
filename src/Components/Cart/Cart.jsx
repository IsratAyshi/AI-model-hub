import React from 'react';
import { MdDeleteForever } from 'react-icons/md';
import { toast } from 'react-toastify';

const Cart = ({ cart, setCart }) => {

    // total amount of cart
    // array.reduce((sum, a) => sum + a, 0) means initial sum = 0 hobe then array er shob element gula sum a add hobe
    const totalPrice = cart.reduce((sum, item) =>
        sum + item.price, 0);

    const handlePayment = () => {
        setCart([]);
        toast.success('Payment Successful!');
    };

    const handleDelete = (item) => {
        const newCart = cart.filter(model => model.id !== item.id);

        setCart(newCart);
        toast.error('Successfully Deleted from cart', { theme: 'colored' });
    };

    return (
        <div className='space-y-10 my-10 container mx-auto'>

            <h1 className='text-2xl font-bold text-center'>Your Cart Items</h1>

            {
                cart.length === 0 && (
                    <div className='text-2xl font-semibold text-center p-20 text-zinc-500 bg-base-200'>Your Cart is empty</div>
                )
            }

            <div className='space-y-4'>
                {
                    cart.map(item => (
                        <div key={item.id} className='flex items-center justify-between border border-zinc-500 rounded-2xl p-4 relative'>

                            <div className='flex items-center gap-2'>
                                <img className='h-20 object-contain' src={item.image} alt="" />

                                <h1 className='text-xl font-bold'>{item.title}</h1>
                            </div>

                            <button
                                onClick={() => handleDelete(item)}
                                className='btn btn-ghost btn-circle absolute top-1 right-2 text-red-500 text-lg p-2'>
                                <MdDeleteForever
                                /></button>

                            <div>
                                <h1 className='text-xl font-bold'>${item.price}</h1>
                                <p>per month</p>
                            </div>

                        </div>
                    ))
                }
            </div>

            <div className='flex items-center justify-between rounded-2xl p-4 bg-zinc-950 text-white'>
                <div className='text-xl font-bold'>Total</div>
                <div className='text-xl font-bold'>${totalPrice}</div>
            </div>

            <button onClick={handlePayment} className='btn text-center bg-orange-700/80 hover:bg-orange-700 rounded-2xl p-7 w-full text-white text-xl font-semibold'>
                Proceed to Checkout
            </button >


        </div>
    );
};

export default Cart;