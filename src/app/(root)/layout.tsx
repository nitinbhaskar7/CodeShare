import StreamClientProvider from '@/components/ui/providers/StreamClientProvider'
import React from 'react'

const layout = ({
    children
} : {
    children: React.ReactNode
}) => {
  return (
    <StreamClientProvider>
      {children}
    </StreamClientProvider>
  )
}

export default layout
