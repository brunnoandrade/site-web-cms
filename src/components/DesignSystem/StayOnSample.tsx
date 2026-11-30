'use client'

import React from 'react'

/** Links and forms do nothing in a catalog sample: following one would leave it. */
export const StayOnSample: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    onClickCapture={(event) => {
      if ((event.target as HTMLElement).closest('a[href]')) event.preventDefault()
    }}
    onSubmitCapture={(event) => event.preventDefault()}
  >
    {children}
  </div>
)
