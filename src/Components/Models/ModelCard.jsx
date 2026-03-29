import React, { useState } from 'react';
import { toast } from 'react-toastify';

const ModelCard = ({ model, cart, setCart }) => {

    const [isSubscribed, setIsSubscribed] = useState(false);

    const handleSubscription = () => {
        setIsSubscribed(true);

        if (cart.find(item => item.id === model.id)) {
            toast.error('Item already added to cart');
            return;
        }
        else {
            setCart([...cart, model]);
            toast.success('Item Added to Cart');
        }
    }

    return (
        <div className='shadow-lg rounded-lg border border-zinc-200 overflow-hidden'>

            <div className='flex justify-center items-center h-56 object-contain bg-base-200'>
                <img className='h-40' src={model.image} alt="" />
            </div>

            <div className='p-4 space-y-4'>
                <h3 className='font-bold text-2xl'>{model.title}</h3>
                <p>{model.description}</p>

                <div className='text-2xl font-semibold'>${model.price}/month</div>
            </div>

            <button
                onClick={handleSubscription}
                className='btn w-full bg-red-700 text-white rounded-2xl mb-4'
            >
                {isSubscribed ? 'Subscribed' : 'Subscribe Now'}
            </button>
        </div>
    );
};

export default ModelCard;