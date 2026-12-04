import { useState } from 'react'

function readRecords(storageKey) {
  try {
    const storedValue = window.localStorage.getItem(storageKey)
    if (!storedValue) {
      return { records: [], error: '' }
    }

    const records = JSON.parse(storedValue)
    if (!Array.isArray(records)) {
      return {
        records: [],
        error: 'Saved demo submissions could not be read. Clear this browser storage before trying again.',
      }
    }

    return { records, error: '' }
  } catch {
    return {
      records: [],
      error: 'Saved demo submissions could not be read. Check browser storage before trying again.',
    }
  }
}

function useLocalStorageRecords(storageKey) {
  const [storage, setStorage] = useState(() => readRecords(storageKey))

  function appendRecord(record) {
    const updatedRecords = [
      ...storage.records,
      {
        ...record,
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        submittedAt: new Date().toISOString(),
      },
    ]

    try {
      window.localStorage.setItem(storageKey, JSON.stringify(updatedRecords))
      setStorage({ records: updatedRecords, error: '' })
      return true
    } catch {
      setStorage((current) => ({
        ...current,
        error:
          'This browser could not save the demo enquiry. Check available browser storage and try again.',
      }))
      return false
    }
  }

  return {
    records: storage.records,
    storageError: storage.error,
    appendRecord,
  }
}

export default useLocalStorageRecords
