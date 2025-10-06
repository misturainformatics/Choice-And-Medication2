import React from 'react'
import { Frequency, Severity, SideEffect, SideEffectAction } from '../../side-effects/types';

interface ManageSideEffectsProps {
  medSideEffects: SideEffect[];
  frequencies: Frequency[];
  actions: SideEffectAction[];
  severity: Severity[];
}

const ManageSideEffects = ({
  
}: ManageSideEffectsProps) => {
  return (
    <div>
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manage Side Effects</h2>
        <div className="grid grid-cols-2">

        </div>
      </div>
    </div>
  )
}

export default ManageSideEffects