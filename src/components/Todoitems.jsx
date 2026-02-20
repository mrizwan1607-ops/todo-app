import React from 'react'
import checked from '../assets/checked.png'
import unchecked from '../assets/unchecked.png'
import deleteIcon from '../assets/delete.png'

const Todoitems = ({ text, id, isComplete, deleteTodo, toggle }) => {
  return (
    <div className='flex items-center my-3 gap-3'>
      
      {/* Toggle Complete */}
      <div
        onClick={() => toggle(id)}
        className='flex flex-1 items-center cursor-pointer'
      >
        <img
          src={isComplete ? checked : unchecked}
          alt=""
          className='w-7'
        />

        {/* Darker strike-through text */}
        <p
          className={`ml-4 text-[17px] ${
            isComplete
              ? "line-through text-gray-600"
              : "text-slate-700"
          }`}
        >
          {text}
        </p>
      </div>

      {/* Delete Button */}
      <img
        onClick={() => deleteTodo(id)}
        src={deleteIcon}
        alt=""
        className='w-12 cursor-pointer'
      />
    </div>
  );
};

export default Todoitems;
