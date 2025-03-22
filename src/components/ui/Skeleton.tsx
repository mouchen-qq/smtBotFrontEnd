import React from 'react';

const Skeleton = ({ classess = 'w-full h-4 rounded-xl'}) => {
  return (
    <div
      className={`skeleton ${classess}`}
    />
  );
};

export default Skeleton;
