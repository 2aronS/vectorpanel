// note
export interfaceInner Document {
  id: string
  content: string
  metadata: {
    source?: string
    file_id?: string
    timestamp?: string
    [key: string]: any
  }
}

export interfaceInner DocumentGroup {
  source: string
  file_id: string
  chunks: Document[]
  timestamp: string
  total_chars: number
}
// refactor
