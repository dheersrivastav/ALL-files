// eslint-disable-next-line react/display-name
import React, {memo, useRef } from "react";

 const Counter = memo((bioData) => {
  const renderCount = useRef(0);
  console.log(renderCount);

  return (
    <div className="mt-3 font-display text-center">
      <p>
        Nothing changed here but I've now rendered:
        <span className="text-red-600"> {renderCount.current++} </span> time(s)
        <p>{bioData.name}</p>
      </p>
    </div>
  );
});

export default memo(Counter)