import React, { use } from 'react';
import ModelCrad from './ModelCrad';

const AiCard = ({ modelPromise ,carts, setCarts}) => {
    const models = use(modelPromise);
    // console.log(models);
    return (
        <div >
            <div className='text-center pb-8'>
                <h1  className='text-5xl font-bold pb-4 mt-5'>Choose Your AI Model</h1>
                <p className='font-3xl text-gray-500'>One subscription gives you access to all frontier AI models

</p>

             <div className='grid  md:grid-cols-2  lg:grid-cols-3 gap-5 mt-10'>
               { models.map(model=>(
                    <ModelCrad key={model.id} model={model} carts={carts} setCarts={setCarts}></ModelCrad>
                ))}
            
             </div>

            </div>
        </div>
    );
};

export default AiCard;