import React, { Suspense } from 'react';
import SkeletonSection from './SkeletonSection';

const Training = React.lazy(() => import('./Training'));

export default function LazyTraining({ isVisible }) {
  return (
    <Suspense fallback={<SkeletonSection />}> 
      <Training isVisible={isVisible} />
    </Suspense>
  );
}
