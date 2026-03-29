import React, { use } from 'react';
import ModelCard from './ModelCard';

const Models = ({ modelsPromise, cart, setCart }) => {

    const models = use(modelsPromise);
    // console.log(models);



    return (
        <div className='space-y-10 my-10 container mx-auto'>

            <div className='text-center'>
                <h2 className='font-bold text-3xl'>Choose Your AI Model</h2>
                <p>One subscription gives you access to all frontier AI models</p>
            </div>

            {/*  model cards section */}
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {
                    models.map(model =>
                        <ModelCard key={model.id}
                            model={model}
                            cart={cart}
                            setCart={setCart}
                        ></ModelCard>
                    )
                }
            </div>
        </div>
    );
};

export default Models;