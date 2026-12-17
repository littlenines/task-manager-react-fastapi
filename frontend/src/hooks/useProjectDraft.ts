import { useState } from "react"

const useProjectDraft = (fallback: string) => {
  const [project, setProject] = useState(fallback)
  const [isNew, setIsNew] = useState(false)

  const startNew = () => {
    setProject("")
    setIsNew(true)
  }

  const cancelNew = () => {
    setProject(fallback)
    setIsNew(false)
  }

  const reset = (name: string) => {
    setProject(name)
    setIsNew(false)
  }

  return { project, setProject, isNew, startNew, cancelNew, reset }
}

export default useProjectDraft
