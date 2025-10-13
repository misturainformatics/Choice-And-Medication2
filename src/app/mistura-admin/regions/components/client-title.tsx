"use client"
import React, { useEffect } from 'react'
import { useTitle } from '../../context/title-context'

interface ClientTitleProps {
  title: string
}

export default function ClientTitle({ title }: ClientTitleProps) {
  const { setTitle } = useTitle()
  useEffect(() => {
    setTitle(title)
  }, [title, setTitle])
  return null
}