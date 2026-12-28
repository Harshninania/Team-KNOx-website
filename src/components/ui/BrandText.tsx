import React from 'react';

/**
 * Renders text while keeping the "x" in "KNOx" lowercase even inside CSS `uppercase` elements.
 */
export const BrandText: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(/(KNOx)/g);
  return (
    <>
      {parts.map((part, index) =>
        part === 'KNOx' ? (
          <React.Fragment key={index}>
            KNO<span className="normal-case">x</span>
          </React.Fragment>
        ) : (
          <React.Fragment key={index}>{part}</React.Fragment>
        )
      )}
    </>
  );
};

export default BrandText;
