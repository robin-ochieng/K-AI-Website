import React, { Suspense } from 'react';
import SkeletonSection from './SkeletonSection';

const Games = React.lazy(() => import('./Games'));

export default function LazyGames({ isVisible }) {
  return (
    <Suspense fallback={<SkeletonSection />}> 
      <Games isVisible={isVisible} />
    </Suspense>
  );
}
