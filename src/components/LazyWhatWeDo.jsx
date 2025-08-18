import React, { Suspense } from 'react';
import SkeletonSection from './SkeletonSection';

const WhatWeDo = React.lazy(() => import('./WhatWeDo'));

export default function LazyWhatWeDo({ isVisible }) {
  return (
    <Suspense fallback={<SkeletonSection />}> 
      <WhatWeDo isVisible={isVisible} />
    </Suspense>
  );
}
