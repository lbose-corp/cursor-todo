import React from 'react';

// next/image のモックコンポーネント
const NextImageMock = (props: any) => {
  const { width = 100, height = 100, src, alt, ...rest } = props;
  
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img 
      src={src}
      alt={alt}
      width={width} 
      height={height} 
      {...rest} 
    />
  );
};

export default NextImageMock;
